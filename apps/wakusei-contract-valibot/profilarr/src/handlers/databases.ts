import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatabases = os.getDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabases = os.postDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabasesId = os.getDatabasesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatabasesId = os.deleteDatabasesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesId = os.patchDatabasesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabasesIdSync = os.postDatabasesIdSync.handler(async ({ input }) => { throw new Error('Not implemented') })
