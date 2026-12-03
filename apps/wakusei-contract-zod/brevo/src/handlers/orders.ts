import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrders = os.getOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersStatus = os.postOrdersStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersStatusBatch = os.postOrdersStatusBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
