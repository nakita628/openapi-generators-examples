import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetReservedNodeExchangeOfferings =
  os.getActionGetReservedNodeExchangeOfferings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetReservedNodeExchangeOfferings =
  os.postActionGetReservedNodeExchangeOfferings.handler(async ({ input }) => { throw new Error('Not implemented') })
