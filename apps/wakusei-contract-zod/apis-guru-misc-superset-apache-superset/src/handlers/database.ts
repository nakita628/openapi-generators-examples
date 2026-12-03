import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatabase = os.getDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabase = os.postDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabaseInfo = os.getDatabaseInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabaseAvailable = os.getDatabaseAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabaseExport = os.getDatabaseExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabaseImport = os.postDatabaseImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabaseTestConnection = os.postDatabaseTestConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDatabaseValidateParameters = os.postDatabaseValidateParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatabasePk = os.getDatabasePk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatabasePk = os.putDatabasePk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatabasePk = os.deleteDatabasePk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabasePkFunctionNames = os.getDatabasePkFunctionNames.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatabasePkRelatedObjects = os.getDatabasePkRelatedObjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatabasePkSchemas = os.getDatabasePkSchemas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabasePkSelectStarTableName = os.getDatabasePkSelectStarTableName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatabasePkSelectStarTableNameSchemaName =
  os.getDatabasePkSelectStarTableNameSchemaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabasePkTableTableNameSchemaName =
  os.getDatabasePkTableTableNameSchemaName.handler(async ({ input }) => { throw new Error('Not implemented') })
