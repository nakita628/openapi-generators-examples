import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCargoGetRouteOriginDestinationFromDateProductCode =
  os.getCargoGetRouteOriginDestinationFromDateProductCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCargoShipmentTrackingAWBPrefixAWBNumber =
  os.getCargoShipmentTrackingAWBPrefixAWBNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
