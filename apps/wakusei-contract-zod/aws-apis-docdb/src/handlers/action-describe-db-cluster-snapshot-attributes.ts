import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDBClusterSnapshotAttributes =
  os.getActionDescribeDBClusterSnapshotAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeDBClusterSnapshotAttributes =
  os.postActionDescribeDBClusterSnapshotAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
