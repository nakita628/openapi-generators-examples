import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVerifiedAccessGroups =
  os.getActionDescribeVerifiedAccessGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVerifiedAccessGroups =
  os.postActionDescribeVerifiedAccessGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
