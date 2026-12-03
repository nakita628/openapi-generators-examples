import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVerifiedAccessTrustProviders =
  os.getActionDescribeVerifiedAccessTrustProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVerifiedAccessTrustProviders =
  os.postActionDescribeVerifiedAccessTrustProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
