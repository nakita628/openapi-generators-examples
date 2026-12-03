import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePartners = os.getActionDescribePartners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribePartners = os.postActionDescribePartners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
