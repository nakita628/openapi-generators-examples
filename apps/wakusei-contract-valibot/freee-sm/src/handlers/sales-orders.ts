import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSalesOrders = os.getSalesOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSalesOrders = os.postSalesOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSalesOrdersId = os.getSalesOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSalesOrdersId = os.patchSalesOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSalesOrdersIdCancellation = os.postSalesOrdersIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
