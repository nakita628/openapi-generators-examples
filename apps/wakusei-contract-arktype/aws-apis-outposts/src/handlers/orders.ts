import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrdersOrderIdCancel = os.postOrdersOrderIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrders = os.postOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrdersOrderId = os.getOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
