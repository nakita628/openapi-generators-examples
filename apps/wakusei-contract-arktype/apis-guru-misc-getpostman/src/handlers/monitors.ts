import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMonitors = os.getMonitors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMonitors = os.postMonitors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMonitorsMonitorUid = os.getMonitorsMonitorUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMonitorsMonitorUid = os.putMonitorsMonitorUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMonitorsMonitorUid = os.deleteMonitorsMonitorUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMonitorsMonitorUidRun = os.postMonitorsMonitorUidRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
