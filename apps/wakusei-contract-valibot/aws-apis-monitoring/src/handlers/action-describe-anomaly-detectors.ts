import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAnomalyDetectors = os.getActionDescribeAnomalyDetectors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAnomalyDetectors = os.postActionDescribeAnomalyDetectors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
