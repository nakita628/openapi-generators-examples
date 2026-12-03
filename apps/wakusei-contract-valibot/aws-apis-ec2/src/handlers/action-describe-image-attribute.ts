import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeImageAttribute = os.getActionDescribeImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeImageAttribute = os.postActionDescribeImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
