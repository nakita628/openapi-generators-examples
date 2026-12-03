import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAggregateIdFormat = os.getActionDescribeAggregateIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAggregateIdFormat = os.postActionDescribeAggregateIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
