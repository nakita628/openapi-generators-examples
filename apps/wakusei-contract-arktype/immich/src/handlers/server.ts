import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServerAbout = os.getServerAbout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerApkLinks = os.getServerApkLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerConfig = os.getServerConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerFeatures = os.getServerFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerLicense = os.getServerLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServerLicense = os.putServerLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServerLicense = os.deleteServerLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerMediaTypes = os.getServerMediaTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerPing = os.getServerPing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerStatistics = os.getServerStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerStorage = os.getServerStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerVersion = os.getServerVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerVersionCheck = os.getServerVersionCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerVersionHistory = os.getServerVersionHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
