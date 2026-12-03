import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDbaasPostgresServiceUpgradeCheck = os.postDbaasPostgresServiceUpgradeCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDbaasPostgresServiceNameConnectionPool =
  os.postDbaasPostgresServiceNameConnectionPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasPostgresServiceNameDatabaseDatabaseName =
  os.deleteDbaasPostgresServiceNameDatabaseDatabaseName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasPostgresNameMigrationStop = os.postDbaasPostgresNameMigrationStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDbaasPostgresServiceNameUser = os.postDbaasPostgresServiceNameUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDbaasPostgresServiceNameDatabase = os.postDbaasPostgresServiceNameDatabase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDbaasPostgresServiceNameUserUsername =
  os.deleteDbaasPostgresServiceNameUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasPostgresServiceNameUserUsernameAllowReplication =
  os.putDbaasPostgresServiceNameUserUsernameAllowReplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasPostgresNameMaintenanceStart = os.putDbaasPostgresNameMaintenanceStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDbaasPostgresServiceNameConnectionPoolConnectionPoolName =
  os.putDbaasPostgresServiceNameConnectionPoolConnectionPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolName =
  os.deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasPostgresServiceNameUserUsernamePasswordReveal =
  os.getDbaasPostgresServiceNameUserUsernamePasswordReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasPostgresName = os.getDbaasPostgresName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasPostgresName = os.postDbaasPostgresName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasPostgresName = os.putDbaasPostgresName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasPostgresName = os.deleteDbaasPostgresName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasPostgresServiceNameUserUsernamePasswordReset =
  os.putDbaasPostgresServiceNameUserUsernamePasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
