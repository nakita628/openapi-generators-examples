import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdminApps = os.getAdminApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminFile = os.getAdminFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminFile = os.postAdminFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminFile = os.deleteAdminFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminFileUsedBy = os.getAdminFileUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminModels = os.getAdminModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminSettings = os.getAdminSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminSettings = os.putAdminSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminSettings = os.patchAdminSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminSystem = os.getAdminSystem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminSystem = os.postAdminSystem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminVersion = os.getAdminVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminVersionHistory = os.getAdminVersionHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminVersionHistoryId = os.getAdminVersionHistoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
