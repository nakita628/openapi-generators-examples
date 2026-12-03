import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSpotInstanceRequests =
  os.getActionDescribeSpotInstanceRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeSpotInstanceRequests =
  os.postActionDescribeSpotInstanceRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
