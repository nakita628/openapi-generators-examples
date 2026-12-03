import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSystemHealth = os.getSystemHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemMetrics = os.getSystemMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemMetricsMetricId = os.getSystemMetricsMetricId.handler(async ({ input }) => { throw new Error('Not implemented') })
