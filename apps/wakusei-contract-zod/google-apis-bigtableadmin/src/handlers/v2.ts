import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2Name = os.putV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameLocations = os.getV2NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameOperations = os.getV2NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameCancel = os.postV2NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameCheckConsistency = os.postV2NameCheckConsistency.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2NameDropRowRange = os.postV2NameDropRowRange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameGenerateConsistencyToken = os.postV2NameGenerateConsistencyToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2NameModifyColumnFamilies = os.postV2NameModifyColumnFamilies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2NameUndelete = os.postV2NameUndelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentAppProfiles = os.getV2ParentAppProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentAppProfiles = os.postV2ParentAppProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentBackups = os.getV2ParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentBackups = os.postV2ParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentBackupsCopy = os.postV2ParentBackupsCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentClusters = os.getV2ParentClusters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentClusters = os.postV2ParentClusters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentHotTablets = os.getV2ParentHotTablets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentInstances = os.getV2ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentInstances = os.postV2ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentTables = os.getV2ParentTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentTables = os.postV2ParentTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentTablesRestore = os.postV2ParentTablesRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceGetIamPolicy = os.postV2ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceSetIamPolicy = os.postV2ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceTestIamPermissions = os.postV2ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
