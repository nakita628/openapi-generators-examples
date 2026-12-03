import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevicesId = os.getDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesId = os.putDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDevicesId = os.deleteDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevicesIdActions = os.postDevicesIdActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdBandwidth = os.getDevicesIdBandwidth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdBgpNeighbors = os.getDevicesIdBgpNeighbors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdBgpSessions = os.getDevicesIdBgpSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevicesIdBgpSessions = os.postDevicesIdBgpSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdCustomdata = os.getDevicesIdCustomdata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdDiagnosticsScreenshot = os.getDevicesIdDiagnosticsScreenshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesIdDiagnosticsHealthRollup = os.getDevicesIdDiagnosticsHealthRollup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesIdEvents = os.getDevicesIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdFirmwareSets = os.getDevicesIdFirmwareSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdIps = os.getDevicesIdIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevicesIdIps = os.postDevicesIdIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdMetadata = os.getDevicesIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdSshKeys = os.getDevicesIdSshKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdTraffic = os.getDevicesIdTraffic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdUsages = os.getDevicesIdUsages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesIdUserdata = os.getDevicesIdUserdata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesInstanceIdIpsIdCustomdata = os.getDevicesInstanceIdIpsIdCustomdata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
