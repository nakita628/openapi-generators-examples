import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeConversionTasks = os.getActionDescribeConversionTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeConversionTasks = os.postActionDescribeConversionTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
