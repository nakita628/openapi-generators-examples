import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAlarmsForMetric = os.getActionDescribeAlarmsForMetric.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeAlarmsForMetric = os.postActionDescribeAlarmsForMetric.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
