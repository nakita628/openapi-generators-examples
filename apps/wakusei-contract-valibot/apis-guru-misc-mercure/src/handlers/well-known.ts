import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWellKnownMercure = os.getWellKnownMercure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWellKnownMercure = os.postWellKnownMercure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellKnownMercureSubscriptions = os.getWellKnownMercureSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWellKnownMercureSubscriptionsTopic =
  os.getWellKnownMercureSubscriptionsTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellKnownMercureSubscriptionsTopicSubscriber =
  os.getWellKnownMercureSubscriptionsTopicSubscriber.handler(async ({ input }) => { throw new Error('Not implemented') })
