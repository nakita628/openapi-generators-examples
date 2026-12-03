import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomMetricMetricName = os.getCustomMetricMetricName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomMetricMetricName = os.postCustomMetricMetricName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCustomMetricMetricName = os.deleteCustomMetricMetricName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCustomMetricMetricName = os.patchCustomMetricMetricName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
