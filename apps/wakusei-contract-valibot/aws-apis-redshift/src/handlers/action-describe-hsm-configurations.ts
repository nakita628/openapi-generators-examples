import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeHsmConfigurations = os.getActionDescribeHsmConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeHsmConfigurations = os.postActionDescribeHsmConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
