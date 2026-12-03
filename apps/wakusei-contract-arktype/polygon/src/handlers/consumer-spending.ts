import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConsumerSpendingEuV1MerchantAggregates =
  os.getConsumerSpendingEuV1MerchantAggregates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerSpendingEuV1MerchantHierarchy =
  os.getConsumerSpendingEuV1MerchantHierarchy.handler(async ({ input }) => { throw new Error('Not implemented') })
