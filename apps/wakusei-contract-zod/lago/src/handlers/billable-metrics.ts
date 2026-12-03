import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBillableMetrics = os.getBillableMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillableMetrics = os.postBillableMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillableMetricsEvaluateExpression =
  os.postBillableMetricsEvaluateExpression.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillableMetricsCode = os.getBillableMetricsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBillableMetricsCode = os.putBillableMetricsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBillableMetricsCode = os.deleteBillableMetricsCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
