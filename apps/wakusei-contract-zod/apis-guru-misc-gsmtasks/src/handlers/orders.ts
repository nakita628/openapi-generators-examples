import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrders = os.getOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrders = os.postOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrdersId = os.getOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersId = os.putOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrdersId = os.patchOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
