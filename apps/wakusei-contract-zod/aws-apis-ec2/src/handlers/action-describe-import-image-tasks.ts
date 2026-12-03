import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeImportImageTasks = os.getActionDescribeImportImageTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeImportImageTasks = os.postActionDescribeImportImageTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
