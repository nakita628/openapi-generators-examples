import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstanceCreditSpecifications =
  os.getActionDescribeInstanceCreditSpecifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeInstanceCreditSpecifications =
  os.postActionDescribeInstanceCreditSpecifications.handler(async ({ input }) => { throw new Error('Not implemented') })
