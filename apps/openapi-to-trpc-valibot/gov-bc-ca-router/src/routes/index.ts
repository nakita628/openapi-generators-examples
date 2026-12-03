import { initTRPC } from '@trpc/server'
import { directionsOutputFormatRouter } from './directions-output-format'
import { distanceOutputFormatRouter } from './distance-output-format'
import { distanceRouter } from './distance'
import { optimalDirectionsOutputFormatRouter } from './optimal-directions-output-format'
import { optimalRouteOutputFormatRouter } from './optimal-route-output-format'
import { routeOutputFormatRouter } from './route-output-format'
import { truckRouter } from './truck'

const t = initTRPC.create()

export const appRouter = t.router({
  directionsOutputFormat: directionsOutputFormatRouter,
  distanceOutputFormat: distanceOutputFormatRouter,
  distance: distanceRouter,
  optimalDirectionsOutputFormat: optimalDirectionsOutputFormatRouter,
  optimalRouteOutputFormat: optimalRouteOutputFormatRouter,
  routeOutputFormat: routeOutputFormatRouter,
  truck: truckRouter,
})
