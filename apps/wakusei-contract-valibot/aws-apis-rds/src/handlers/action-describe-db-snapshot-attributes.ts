import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBSnapshotAttributes =
  os.getActionDescribeDBSnapshotAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeDBSnapshotAttributes =
  os.postActionDescribeDBSnapshotAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
