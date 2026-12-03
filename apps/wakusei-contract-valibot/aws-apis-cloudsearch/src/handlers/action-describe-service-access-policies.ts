import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeServiceAccessPolicies =
  os.getActionDescribeServiceAccessPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeServiceAccessPolicies =
  os.postActionDescribeServiceAccessPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
