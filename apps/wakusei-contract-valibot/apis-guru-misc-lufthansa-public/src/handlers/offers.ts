import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOffersLoungesLocation = os.getOffersLoungesLocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass =
  os.getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass.handler(async ({ input }) => { throw new Error('Not implemented') })
