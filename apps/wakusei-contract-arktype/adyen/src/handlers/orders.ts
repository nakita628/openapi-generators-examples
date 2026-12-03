import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrders = os.postOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersCancel = os.postOrdersCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
