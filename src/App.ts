import { domElement, panel } from './dom'
import { vertexTemplate, canvas, controls } from './diagram'
import { plot } from './chart'
import { SankeyChart } from '@visuallyjs/browser-ui'
import { EVENT_TAP } from '@visuallyjs/browser-ui'
import { SupplyChainNode } from './components/SupplyChainNode'
import renderOptions from './render-options.js'
import { resolveNodeColor } from './constants.js'
import SupplyChainPalette from './SupplyChainPalette.ts'
import SupplyChainInspector from './Inspector.ts'
export default function App({ url }) {
  let pivotProperty = ''
  function setPivotProperty(next) {
    const value = typeof next === 'function' ? next(pivotProperty) : next
    if (!Object.is(pivotProperty, value)) {
      pivotProperty = value
      redraw()
    }
  }

  const { host, refresh: redraw, show } = panel('App', draw)
  function draw() {
    const viewOptions = {
      nodeTypes: {
        default: {
          template: vertexTemplate('app-app-1', SupplyChainNode),
        },
      },
    }
    const edgeTypes = {
      default: {
        targetMarker: 'PlainArrow',
        //  label:"{{transitMode}}",
        events: {
          [EVENT_TAP]: ({ obj, model }) => {
            model.setSelection(obj)
          },
        },
      },
    }
    const modelOptions = {
      edgeFactory: (model, type, data, cb) => {
        cb({
          type,
          value: 100,
          transitMode: 'Air',
          carrier: 'FedEx',
        })
      },
    }
    return domElement(
      'div',
      {
        className: 'vjs-supply-chain',
      },
      domElement(
        'div',
        {
          className: 'vjs-supply-chain-toolbar',
        },
        domElement('strong', {}, 'Supply Chain Analyzer'),
        domElement(
          'div',
          {
            className: 'pivot-controls',
          },
          domElement('span', {}, 'Pivot Sankey:'),
          domElement(
            'select',
            {
              value: pivotProperty,
              onChange: (e) => setPivotProperty(e.target.value),
            },
            domElement(
              'option',
              {
                value: '',
              },
              'Direct (No Pivot)',
            ),
            domElement(
              'option',
              {
                value: 'transitMode',
              },
              'By Transit Mode',
            ),
            domElement(
              'option',
              {
                value: 'carrier',
              },
              'By Carrier',
            ),
          ),
        ),
      ),
      domElement(
        'div',
        {
          className: 'vjs-supply-chain-canvas',
        },
        [
          SupplyChainPalette(),
          domElement(
            'div',
            {
              className: 'vjs-supply-chain-view-panel',
            },
            canvas(
              {
                url,
                modelOptions,
                options: {
                  ...renderOptions,
                  vertices: {
                    ...renderOptions.vertices,
                    ...viewOptions,
                  },
                  edges: {
                    types: edgeTypes,
                  },
                },
              },
              controls({}),
            ),
            SupplyChainInspector(),
          ),
          domElement(
            'div',
            {
              className: 'vjs-supply-chain-view-panel',
            },
            plot(SankeyChart, {
              style: {
                height: '500px',
              },
              options: {
                labelProperty: 'name',
                linkColorStrategy: 'source',
                colorGenerator: {
                  generate: (obj) => resolveNodeColor(obj.type),
                },
              },
              pivot: pivotProperty,
            }),
          ),
        ],
      ),
    )
  }
  return show()
}
