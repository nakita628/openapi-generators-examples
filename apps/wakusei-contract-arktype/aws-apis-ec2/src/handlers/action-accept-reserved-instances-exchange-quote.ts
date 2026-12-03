import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAcceptReservedInstancesExchangeQuote =
  os.getActionAcceptReservedInstancesExchangeQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAcceptReservedInstancesExchangeQuote =
  os.postActionAcceptReservedInstancesExchangeQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
