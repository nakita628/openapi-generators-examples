import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeExportTasks = os.getActionDescribeExportTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeExportTasks = os.postActionDescribeExportTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
