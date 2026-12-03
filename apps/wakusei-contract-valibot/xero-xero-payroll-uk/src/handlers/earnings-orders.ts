import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEarningsOrders = os.getEarningsOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEarningsOrdersId = os.getEarningsOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
