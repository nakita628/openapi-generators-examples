import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStorage = os.getActionDescribeStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeStorage = os.postActionDescribeStorage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
