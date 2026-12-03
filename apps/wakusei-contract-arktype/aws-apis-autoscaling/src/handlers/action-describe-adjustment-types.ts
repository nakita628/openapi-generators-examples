import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAdjustmentTypes = os.getActionDescribeAdjustmentTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAdjustmentTypes = os.postActionDescribeAdjustmentTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
