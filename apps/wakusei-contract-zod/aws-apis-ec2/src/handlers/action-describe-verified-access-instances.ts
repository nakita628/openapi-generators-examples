import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVerifiedAccessInstances =
  os.getActionDescribeVerifiedAccessInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVerifiedAccessInstances =
  os.postActionDescribeVerifiedAccessInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
