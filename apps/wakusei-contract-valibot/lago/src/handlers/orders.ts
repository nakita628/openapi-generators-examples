import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrders = os.getOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrdersLagoId = os.getOrdersLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersLagoIdExecute = os.postOrdersLagoIdExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
