import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeUpdateActions = os.getActionDescribeUpdateActions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeUpdateActions = os.postActionDescribeUpdateActions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
