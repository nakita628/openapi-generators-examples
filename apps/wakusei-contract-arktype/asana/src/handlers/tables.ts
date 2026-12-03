import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTablesTableGidRecords = os.getTablesTableGidRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTables = os.postTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTablesTableGid = os.getTablesTableGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTablesTableGid = os.putTablesTableGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTablesTableGid = os.deleteTablesTableGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTablesTableGidAddCustomFieldSetting =
  os.postTablesTableGidAddCustomFieldSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTablesTableGidRemoveCustomFieldSetting =
  os.postTablesTableGidRemoveCustomFieldSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTablesTableGidGetCustomFieldSettings =
  os.getTablesTableGidGetCustomFieldSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTablesTableGidCustomFieldSettings = os.getTablesTableGidCustomFieldSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
