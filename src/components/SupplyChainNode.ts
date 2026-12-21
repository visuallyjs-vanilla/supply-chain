import { domElement } from '../dom'
import { resolveNodeColor } from '../constants.js'
export function SupplyChainNode({ data, model, obj }) {
  const color = resolveNodeColor(data.type)
  return domElement(
    'div',
    {
      style: {
        '--node-color': color,
      },
      'data-vjs-target': 'true',
      className: 'vjs-supply-chain-node',
    },
    domElement(
      'div',
      {
        className: 'vjs-supply-chain-node-type',
      },
      data.type.toUpperCase(),
    ),
    domElement(
      'div',
      {
        style: {
          fontSize: '14px',
        },
      },
      data.name || data.label,
    ),
    domElement('div', {
      className: 'vjs-connect',
      'data-vjs-source': 'true',
    }),
  )
}
