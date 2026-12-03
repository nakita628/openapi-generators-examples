import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetricsConformanceAggregate = os.getMetricsConformanceAggregate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetricsConformanceServiceServiceId =
  os.getMetricsConformanceServiceServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsInvocationsGlobal = os.getMetricsInvocationsGlobal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetricsInvocationsGlobalLatest = os.getMetricsInvocationsGlobalLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetricsInvocationsTop = os.getMetricsInvocationsTop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsInvocationsServiceNameServiceVersion =
  os.getMetricsInvocationsServiceNameServiceVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsTestsLatest = os.getMetricsTestsLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
