import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeScheduledInstances = os.getActionDescribeScheduledInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeScheduledInstances = os.postActionDescribeScheduledInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
