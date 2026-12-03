import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEnvironmentResources =
  os.getActionDescribeEnvironmentResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeEnvironmentResources =
  os.postActionDescribeEnvironmentResources.handler(async ({ input }) => { throw new Error('Not implemented') })
