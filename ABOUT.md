---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# Supply Chain in vanilla TypeScript

Design and analyse supply chain networks with a drag-and-drop diagram editor, configurable shipment volumes, carriers and transit modes, and a synchronised Sankey chart that automatically updates as the network changes. Pivot the chart by carrier or transit mode to explore alternative views of the same data.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

The network editor and Sankey chart read the same shipment model. The diagram owns the positioned sites and connections. The pivot is a view setting, so an operator can regroup shipments without moving the sites.

The `plot` helper in [chart.ts](src/chart.ts) reads `getSurface().model` when the chart host connects. This supplies the diagram model directly to the Sankey constructor. App keeps `pivotProperty` outside that model.

## Project structure

- [main.ts](src/main.ts) starts the app in the page root.
- [App.ts](src/App.ts) composes the controls and views.
- [diagram.ts](src/diagram.ts) creates the surface in `canvas` and queues dependent tools with `whenReady`.
- [chart.ts](src/chart.ts) creates the chart and disposes of it when its host is removed.
- [dom.ts](src/dom.ts) builds elements with `domElement` and attaches native event handlers.
- [Inspector.ts](src/Inspector.ts) — The inspector selects fields according to the current object.

## Initialisation

[Vite](vite.config.ts) loads [main.ts](src/main.ts) through [index.html](index.html). The entry point imports the styles and uses `append` from [dom.ts](src/dom.ts) to mount `App` on the `root` element. The `canvas` helper queues a microtask and checks that its host is connected before mounting the surface. `createSurface` binds the model and rendering options to that element. The [sample data](public/dataset.json) is served at `/dataset.json`.

## Data model

This is the first shipment in [dataset.json](public/dataset.json).

```json
{
  "source": "S1",
  "target": "P1",
  "data": {
    "value": 500,
    "label": "Chips",
    "transitMode": "Air",
    "carrier": "FedEx"
  }
}
```

The first edge connects supplier `S1` to `P1`. The shipment value is 500, the transit mode is Air and the carrier is FedEx. The chart reads the link value for magnitude and the chosen property for grouping.

## Rendering

The chart host identifier includes the pivot. Selecting another grouping replaces the chart while preserving the surface. The chart uses `name` for labels and colours links by source. `resolveNodeColor` maps the site type to a colour.

## User interactions

Choose By Carrier. The selector assigns `carrier` to `pivotProperty`, which groups flows by carrier. Switch back to Direct and check that the site coordinates have stayed fixed. Select a connection on the canvas to inspect the underlying shipment.

## Custom functionality

The `edgeFactory` callback supplies defaults for a new connection, including its transit mode and carrier. If you add a grouping field, populate it on new connections as well as in the sample.

## Extending the application

Set the initial `pivotProperty` in [App](src/App.ts) to `carrier`. Confirm that By Carrier is selected on first load. Edit the carrier on a sample shipment and compare the grouped chart with the direct view.

## Related documentation

See [Building a chart](https://visuallyjs.com/docs/charts/building-a-chart?lib=vanilla) for chart components and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=vanilla) for model events.
