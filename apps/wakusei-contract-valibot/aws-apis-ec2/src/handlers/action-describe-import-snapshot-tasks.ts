import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeImportSnapshotTasks = os.getActionDescribeImportSnapshotTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeImportSnapshotTasks =
  os.postActionDescribeImportSnapshotTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
