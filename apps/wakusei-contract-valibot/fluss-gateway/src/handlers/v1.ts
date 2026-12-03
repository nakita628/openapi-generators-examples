import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Clusters = os.getV1Clusters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ClustersClusterDatabases = os.getV1ClustersClusterDatabases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ClustersClusterDatabases = os.postV1ClustersClusterDatabases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ClustersClusterDatabasesDatabase =
  os.deleteV1ClustersClusterDatabasesDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ClustersClusterDatabasesDatabaseTables =
  os.getV1ClustersClusterDatabasesDatabaseTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ClustersClusterDatabasesDatabaseTables =
  os.postV1ClustersClusterDatabasesDatabaseTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ClustersClusterDatabasesDatabaseTablesTable =
  os.getV1ClustersClusterDatabasesDatabaseTablesTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ClustersClusterDatabasesDatabaseTablesTable =
  os.deleteV1ClustersClusterDatabasesDatabaseTablesTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ClustersClusterDatabasesDatabaseTablesTable =
  os.patchV1ClustersClusterDatabasesDatabaseTablesTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ClustersClusterDatabasesDatabaseTablesTablePartitions =
  os.getV1ClustersClusterDatabasesDatabaseTablesTablePartitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ClustersClusterDatabasesDatabaseTablesTablePartitions =
  os.postV1ClustersClusterDatabasesDatabaseTablesTablePartitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition =
  os.deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1ClustersClusterDatabasesDatabaseTablesTableRecords =
  os.postV1ClustersClusterDatabasesDatabaseTablesTableRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OpenapiJson = os.getV1OpenapiJson.handler(async ({ input }) => { throw new Error('Not implemented') })
