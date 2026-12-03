import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSubnets = os.getActionDescribeSubnets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeSubnets = os.postActionDescribeSubnets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
