import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeConfigurationSet = os.getActionDescribeConfigurationSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeConfigurationSet = os.postActionDescribeConfigurationSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
