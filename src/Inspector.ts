import { domElement } from './dom'
import { inspector } from './diagram'
import { Node, Edge } from '@visuallyjs/browser-ui'
export default function SupplyChainInspector() {
  return inspector(
    {
      className: 'vjs-supply-chain-inspector',
    },
    (current) => [
      current?.objectType === Node.objectType && [
        domElement('label', {}, 'Name:'),
        domElement('input', {
          type: 'text',
          'vjs-att': 'name',
          placeholder: 'name',
        }),
      ],
      current?.objectType === Edge.objectType && [
        domElement('label', {}, 'Value'),
        domElement('input', {
          type: 'text',
          'vjs-att': 'value',
          'vjs-datatype': 'integer',
        }),
        domElement('label', {}, 'Transit Mode'),
        domElement(
          'select',
          {
            'vjs-att': 'transitMode',
          },
          domElement(
            'option',
            {
              value: 'Air',
            },
            'Air',
          ),
          domElement(
            'option',
            {
              value: 'Sea',
            },
            'Sea',
          ),
          domElement(
            'option',
            {
              value: 'Road',
            },
            'Road',
          ),
        ),
        domElement('label', {}, 'Carrier'),
        domElement(
          'select',
          {
            'vjs-att': 'carrier',
          },
          domElement(
            'option',
            {
              value: 'Maersk',
            },
            'Maersk',
          ),
          domElement(
            'option',
            {
              value: 'DHL',
            },
            'DHL',
          ),
          domElement(
            'option',
            {
              value: 'FedEx',
            },
            'FedEx',
          ),
          domElement(
            'option',
            {
              value: 'UPS',
            },
            'UPS',
          ),
          domElement(
            'option',
            {
              value: 'DBCargo',
            },
            'DBCargo',
          ),
          domElement(
            'option',
            {
              value: 'Emirates',
            },
            'Emirates',
          ),
        ),
      ],
    ],
  )
}
