import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstances = os.getActionDescribeInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeInstances = os.postActionDescribeInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
