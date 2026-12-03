import { initTRPC } from '@trpc/server'
import { getArrivalsAndDeparturesByCRSRouter } from './get-arrivals-and-departures-by-crs'
import { getArrivalsByCRSRouter } from './get-arrivals-by-crs'
import { getDeparturesByCRSRouter } from './get-departures-by-crs'
import { getFastestDeparturesByCRSRouter } from './get-fastest-departures-by-crs'
import { getNextDeparturesByCRSRouter } from './get-next-departures-by-crs'
import { getServiceDetailsByIDRouter } from './get-service-details-by-id'

const t = initTRPC.create()

export const appRouter = t.router({
  getArrivalsAndDeparturesByCRS: getArrivalsAndDeparturesByCRSRouter,
  getArrivalsByCRS: getArrivalsByCRSRouter,
  getDeparturesByCRS: getDeparturesByCRSRouter,
  getFastestDeparturesByCRS: getFastestDeparturesByCRSRouter,
  getNextDeparturesByCRS: getNextDeparturesByCRSRouter,
  getServiceDetailsByID: getServiceDetailsByIDRouter,
})
