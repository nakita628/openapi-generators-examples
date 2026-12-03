import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVerifiedAccessEndpoints =
  os.getActionDescribeVerifiedAccessEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVerifiedAccessEndpoints =
  os.postActionDescribeVerifiedAccessEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
