import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNumberOrders = os.getNumberOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNumberOrders = os.postNumberOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNumberOrdersNumberOrderId = os.getNumberOrdersNumberOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNumberOrdersNumberOrderId = os.patchNumberOrdersNumberOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
