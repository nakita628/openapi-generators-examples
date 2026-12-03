import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Orders = os.getV1Orders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrdersOrderId = os.getV1OrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
