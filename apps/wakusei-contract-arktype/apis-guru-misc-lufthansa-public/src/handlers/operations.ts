import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperationsFlightstatusArrivalsAirportCodeFromDateTime =
  os.getOperationsFlightstatusArrivalsAirportCodeFromDateTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOperationsFlightstatusDeparturesAirportCodeFromDateTime =
  os.getOperationsFlightstatusDeparturesAirportCodeFromDateTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOperationsFlightstatusRouteOriginDestinationDate =
  os.getOperationsFlightstatusRouteOriginDestinationDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOperationsFlightstatusFlightNumberDate =
  os.getOperationsFlightstatusFlightNumberDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOperationsSchedulesOriginDestinationFromDateTime =
  os.getOperationsSchedulesOriginDestinationFromDateTime.handler(async ({ input }) => { throw new Error('Not implemented') })
