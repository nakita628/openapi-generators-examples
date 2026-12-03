import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMonitor = os.getMonitor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMonitor = os.postMonitor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMonitorMonitorId = os.getMonitorMonitorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMonitorMonitorId = os.deleteMonitorMonitorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMonitorMonitorId = os.patchMonitorMonitorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMonitorMonitorIdRun = os.postMonitorMonitorIdRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMonitorMonitorIdChecks = os.getMonitorMonitorIdChecks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMonitorMonitorIdChecksCheckId = os.getMonitorMonitorIdChecksCheckId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
