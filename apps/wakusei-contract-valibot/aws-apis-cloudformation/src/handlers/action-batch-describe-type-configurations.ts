import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBatchDescribeTypeConfigurations =
  os.getActionBatchDescribeTypeConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionBatchDescribeTypeConfigurations =
  os.postActionBatchDescribeTypeConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
