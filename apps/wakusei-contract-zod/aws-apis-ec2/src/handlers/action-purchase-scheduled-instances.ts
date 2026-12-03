import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPurchaseScheduledInstances = os.getActionPurchaseScheduledInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPurchaseScheduledInstances = os.postActionPurchaseScheduledInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
