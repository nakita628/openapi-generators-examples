import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFleetMetricMetricName = os.getFleetMetricMetricName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFleetMetricMetricName = os.putFleetMetricMetricName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFleetMetricMetricName = os.deleteFleetMetricMetricName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchFleetMetricMetricName = os.patchFleetMetricMetricName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
