import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBInstances = os.getActionDescribeDBInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeDBInstances = os.postActionDescribeDBInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
