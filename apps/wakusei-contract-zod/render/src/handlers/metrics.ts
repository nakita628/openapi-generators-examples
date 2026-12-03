import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetricsCpu = os.getMetricsCpu.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsCpuLimit = os.getMetricsCpuLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsCpuTarget = os.getMetricsCpuTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsMemory = os.getMetricsMemory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsMemoryLimit = os.getMetricsMemoryLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsMemoryTarget = os.getMetricsMemoryTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsHttpRequests = os.getMetricsHttpRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsHttpLatency = os.getMetricsHttpLatency.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsBandwidth = os.getMetricsBandwidth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsBandwidthSources = os.getMetricsBandwidthSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetricsDiskUsage = os.getMetricsDiskUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsDiskCapacity = os.getMetricsDiskCapacity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsInstanceCount = os.getMetricsInstanceCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsActiveConnections = os.getMetricsActiveConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetricsReplicationLag = os.getMetricsReplicationLag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsFiltersApplication = os.getMetricsFiltersApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetricsFiltersHttp = os.getMetricsFiltersHttp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsFiltersPath = os.getMetricsFiltersPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsTaskRunsQueued = os.getMetricsTaskRunsQueued.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsTaskRunsCompleted = os.getMetricsTaskRunsCompleted.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
