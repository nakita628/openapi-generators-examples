import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListOrders = os.getListOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
