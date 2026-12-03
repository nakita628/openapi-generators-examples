import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOffersFaresAllfares = os.getOffersFaresAllfares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOffersFaresBestfares = os.getOffersFaresBestfares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOffersFaresDeeplink = os.getOffersFaresDeeplink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOffersFaresDeeplinkFfp = os.getOffersFaresDeeplinkFfp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOffersFaresDeeplinkItco = os.getOffersFaresDeeplinkItco.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOffersFaresFares = os.getOffersFaresFares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOffersFaresLowestfares = os.getOffersFaresLowestfares.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOffersFaresSubscriptions = os.getOffersFaresSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOffersOndRouteOriginDestination = os.getOffersOndRouteOriginDestination.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOffersOndStatus = os.getOffersOndStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOffersOndTop = os.getOffersOndTop.handler(async ({ input }) => { throw new Error('Not implemented') })
