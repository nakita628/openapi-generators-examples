import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOmnichannelSubscriptionsOmnichannelSubscriptionIdMove =
  os.postOmnichannelSubscriptionsOmnichannelSubscriptionIdMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOmnichannelSubscriptionsOmnichannelSubscriptionId =
  os.getOmnichannelSubscriptionsOmnichannelSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactions =
  os.getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactions.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getOmnichannelSubscriptions = os.getOmnichannelSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
