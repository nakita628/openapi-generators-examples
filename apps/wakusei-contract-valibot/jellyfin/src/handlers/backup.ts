import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBackup = os.getBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBackupCreate = os.postBackupCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupManifest = os.getBackupManifest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBackupRestore = os.postBackupRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
