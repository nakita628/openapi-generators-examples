import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSpotFleetRequestHistory =
  os.getActionDescribeSpotFleetRequestHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeSpotFleetRequestHistory =
  os.postActionDescribeSpotFleetRequestHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
