import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeReservedNodeExchangeStatus =
  os.getActionDescribeReservedNodeExchangeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeReservedNodeExchangeStatus =
  os.postActionDescribeReservedNodeExchangeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
