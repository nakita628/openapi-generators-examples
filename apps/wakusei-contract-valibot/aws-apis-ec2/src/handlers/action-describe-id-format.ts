import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIdFormat = os.getActionDescribeIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeIdFormat = os.postActionDescribeIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
