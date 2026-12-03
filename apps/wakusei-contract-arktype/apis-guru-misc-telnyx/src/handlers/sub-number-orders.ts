import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubNumberOrders = os.getSubNumberOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubNumberOrdersSubNumberOrderId = os.getSubNumberOrdersSubNumberOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubNumberOrdersSubNumberOrderId = os.patchSubNumberOrdersSubNumberOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
