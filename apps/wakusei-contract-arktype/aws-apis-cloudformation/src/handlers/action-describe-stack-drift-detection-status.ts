import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeStackDriftDetectionStatus =
  os.getActionDescribeStackDriftDetectionStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeStackDriftDetectionStatus =
  os.postActionDescribeStackDriftDetectionStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
