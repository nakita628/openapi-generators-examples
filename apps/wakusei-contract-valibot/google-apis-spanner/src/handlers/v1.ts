import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteV1Database = os.deleteV1Database.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatabaseDdl = os.getV1DatabaseDdl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DatabaseDdl = os.patchV1DatabaseDdl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatabaseSessions = os.getV1DatabaseSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DatabaseSessions = os.postV1DatabaseSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DatabaseSessionsBatchCreate = os.postV1DatabaseSessionsBatchCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameScans = os.getV1NameScans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Parent = os.getV1Parent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentBackupOperations = os.getV1ParentBackupOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentBackups = os.getV1ParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentBackups = os.postV1ParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentBackupsCopy = os.postV1ParentBackupsCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDatabaseOperations = os.getV1ParentDatabaseOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDatabaseRoles = os.getV1ParentDatabaseRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDatabases = os.getV1ParentDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDatabases = os.postV1ParentDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDatabasesRestore = os.postV1ParentDatabasesRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentInstanceConfigOperations = os.getV1ParentInstanceConfigOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentInstanceConfigs = os.getV1ParentInstanceConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentInstanceConfigs = os.postV1ParentInstanceConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentInstances = os.getV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentInstances = os.postV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ResourceGetIamPolicy = os.postV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SessionBeginTransaction = os.postV1SessionBeginTransaction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SessionCommit = os.postV1SessionCommit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SessionExecuteBatchDml = os.postV1SessionExecuteBatchDml.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SessionExecuteSql = os.postV1SessionExecuteSql.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SessionExecuteStreamingSql = os.postV1SessionExecuteStreamingSql.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SessionPartitionQuery = os.postV1SessionPartitionQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SessionPartitionRead = os.postV1SessionPartitionRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SessionRead = os.postV1SessionRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SessionRollback = os.postV1SessionRollback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SessionStreamingRead = os.postV1SessionStreamingRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
