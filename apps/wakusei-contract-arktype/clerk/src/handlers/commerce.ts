import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommercePlans = os.getCommercePlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommerceSubscriptionItems = os.getCommerceSubscriptionItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCommerceSubscriptionItemsSubscriptionItemId =
  os.deleteCommerceSubscriptionItemsSubscriptionItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
