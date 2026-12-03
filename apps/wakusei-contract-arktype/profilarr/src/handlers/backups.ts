import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBackups = os.getBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBackups = os.postBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupsFilename = os.getBackupsFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBackupsFilename = os.deleteBackupsFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBackupsUpload = os.postBackupsUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupsSettings = os.getBackupsSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBackupsSettings = os.patchBackupsSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
