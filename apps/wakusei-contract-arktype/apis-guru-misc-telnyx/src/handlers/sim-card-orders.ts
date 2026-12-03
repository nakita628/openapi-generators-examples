import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSimCardOrders = os.getSimCardOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimCardOrders = os.postSimCardOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimCardOrdersId = os.getSimCardOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
