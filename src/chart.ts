import { connected, domElement } from './dom'
import { getSurface } from './diagram'
export function plot(Chart: any, { className, style, options, pivot }: any) {
  const host = domElement('div', { className, style, 'data-island': 'chart' + pivot })
  return connected(host, () => {
    const chart = new Chart(host, { ...options, dataSource: getSurface().model, pivot })

    return () => chart.destroy?.()
  })
}
