import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWellKnownMercure = os.getWellKnownMercure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWellKnownMercure = os.postWellKnownMercure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellKnownOauthProtectedResourceWellKnownMercure =
  os.getWellKnownOauthProtectedResourceWellKnownMercure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellKnownMercureSubscriptions = os.getWellKnownMercureSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWellKnownMercureSubscriptionsMatchTypeMatch =
  os.getWellKnownMercureSubscriptionsMatchTypeMatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber =
  os.getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber.handler(async ({ input }) => { throw new Error('Not implemented') })
