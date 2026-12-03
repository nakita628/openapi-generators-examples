import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeRouteTables = os.getActionDescribeRouteTables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeRouteTables = os.postActionDescribeRouteTables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
