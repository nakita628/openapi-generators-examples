import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOmnichannelSubscriptionItemUpdated =
  os.postOmnichannelSubscriptionItemUpdated.handler(async ({ input }) => { throw new Error('Not implemented') })
