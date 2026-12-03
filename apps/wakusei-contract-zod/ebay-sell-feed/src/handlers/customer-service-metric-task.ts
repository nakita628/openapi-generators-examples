import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomerServiceMetricTask = os.getCustomerServiceMetricTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomerServiceMetricTask = os.postCustomerServiceMetricTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomerServiceMetricTaskTaskId = os.getCustomerServiceMetricTaskTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
