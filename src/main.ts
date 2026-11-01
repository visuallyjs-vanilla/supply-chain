import '@visuallyjs/browser-ui/css/visuallyjs.css';
import './supply-chain.css';
import { createSurface, Palette, ControlsComponent, VanillaInspector, isNode, SankeyChart } from '@visuallyjs/browser-ui';
import { NODE_TYPES, resolveNodeType, resolveNodeColor } from './constants';
import options from './render-options';
const root = document.querySelector<HTMLElement>('#app')!;
root.innerHTML = '<div class="vjs-supply-chain"><div class="vjs-supply-chain-toolbar"><strong>Supply Chain Analyzer</strong><div class="pivot-controls"><label for="pivot">Pivot Sankey:</label><select id="pivot"><option value="">Direct (No Pivot)</option><option value="transitMode">By Transit Mode</option><option value="carrier">By Carrier</option></select></div></div><div class="vjs-supply-chain-canvas"><div id="palette" class="vjs-supply-chain-palette"></div><div class="vjs-supply-chain-view-panel"><div id="canvas" style="position:relative;flex:1;min-height:500px"></div><div id="controls"></div><div id="inspector" class="vjs-supply-chain-inspector"></div></div><div class="vjs-supply-chain-view-panel"><div id="chart" style="height:500px;width:100%"></div></div></div></div>';
const nodeMappings = Object.fromEntries(NODE_TYPES.map(type => [type.type, { template: `<div style="--node-color:${resolveNodeColor(type.type)}" data-vjs-target="true" class="vjs-supply-chain-node"><div class="vjs-supply-chain-node-type">${type.type.toUpperCase()}</div><div style="font-size:14px">{{name || label}}</div><div class="vjs-connect" data-vjs-source="true"></div></div>`, events: { tap: p => p.model.setSelection(p.obj) } }]));
const surface = createSurface(document.querySelector<HTMLElement>('#canvas')!, { ...options, view: { nodes: nodeMappings, edges: { default: { targetMarker: 'PlainArrow', events: { tap: p => p.model.setSelection(p.obj) } } } } } as any, { edgeFactory: (_model, type, _data, cb) => { cb({ type, value: 100, transitMode: 'Air', carrier: 'FedEx' }); return true; } });
const palette = document.querySelector<HTMLElement>('#palette')!;
for (const nt of NODE_TYPES) {
    const item = document.createElement('div');
    item.className = 'vjs-supply-chain-palette-item';
    item.dataset.vjsType = nt.type;
    item.title = 'Drag to add new';
    item.style.setProperty('--node-color', nt.color);
    const header = document.createElement('div');
    header.className = 'vjs-supply-chain-item-header';
    header.textContent = nt.type.toUpperCase();
    item.append(header);
    palette.append(item);
}
new Palette(surface, { source: palette, dataGenerator: el => { const type = el.getAttribute('data-vjs-type')!; return { type, name: resolveNodeType(type).label }; } });
new ControlsComponent(document.querySelector<HTMLElement>('#controls')!, surface);
new VanillaInspector({ ui: surface, container: document.querySelector<HTMLElement>('#inspector')!, templateResolver: obj => isNode(obj) ? '<label>Name:<input type="text" vjs-att="name" placeholder="name"/></label>' : '<label>Value<input type="text" vjs-att="value" vjs-datatype="integer"/></label><label>Transit Mode<select vjs-att="transitMode"><option>Air</option><option>Sea</option><option>Road</option></select></label><label>Carrier<select vjs-att="carrier"><option>Maersk</option><option>DHL</option><option>FedEx</option><option>UPS</option><option>DBCargo</option><option>Emirates</option></select></label>' });
const chart = new SankeyChart(document.querySelector<HTMLElement>('#chart')!, { dataSource: surface.model, labelProperty: 'name', linkColorStrategy: 'source', colorGenerator: { generate: obj => resolveNodeColor(obj.type) } } as any);
document.querySelector<HTMLSelectElement>('#pivot')!.addEventListener('change', e => chart.pivot((e.target as HTMLSelectElement).value || null));
surface.model.load({ url: '/dataset.json' });
