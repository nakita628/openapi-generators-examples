import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTables = os.getTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTables = os.postTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTablesFullName = os.getTablesFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTablesFullName = os.deleteTablesFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTablesFullName = os.patchTablesFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
