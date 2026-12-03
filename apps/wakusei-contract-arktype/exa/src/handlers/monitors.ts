import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMonitors = os.getMonitors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMonitors = os.postMonitors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMonitorsBatch = os.postMonitorsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMonitorsId = os.getMonitorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMonitorsId = os.deleteMonitorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMonitorsId = os.patchMonitorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMonitorsIdTrigger = os.postMonitorsIdTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMonitorsIdRuns = os.getMonitorsIdRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMonitorsIdRunsRunId = os.getMonitorsIdRunsRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
