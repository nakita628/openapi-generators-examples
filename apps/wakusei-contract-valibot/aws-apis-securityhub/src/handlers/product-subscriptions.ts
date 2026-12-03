import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteProductSubscriptionsProductSubscriptionArn =
  os.deleteProductSubscriptionsProductSubscriptionArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductSubscriptions = os.getProductSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProductSubscriptions = os.postProductSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
