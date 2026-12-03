import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatabases = os.getDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabases = os.postDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabasesDatabaseId = os.getDatabasesDatabaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatabasesDatabaseId = os.putDatabasesDatabaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatabasesDatabaseId = os.deleteDatabasesDatabaseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatabasesDatabaseIdCollections = os.getDatabasesDatabaseIdCollections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDatabasesDatabaseIdCollections = os.postDatabasesDatabaseIdCollections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatabasesDatabaseIdCollectionsCollectionId =
  os.getDatabasesDatabaseIdCollectionsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatabasesDatabaseIdCollectionsCollectionId =
  os.putDatabasesDatabaseIdCollectionsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatabasesDatabaseIdCollectionsCollectionId =
  os.deleteDatabasesDatabaseIdCollectionsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabasesDatabaseIdCollectionsCollectionIdAttributes =
  os.getDatabasesDatabaseIdCollectionsCollectionIdAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIp =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesIp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesString =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesString.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl =
  os.postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesKey =
  os.getDatabasesDatabaseIdCollectionsCollectionIdAttributesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey =
  os.deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getDatabasesDatabaseIdCollectionsCollectionIdDocuments =
  os.getDatabasesDatabaseIdCollectionsCollectionIdDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabasesDatabaseIdCollectionsCollectionIdDocuments =
  os.postDatabasesDatabaseIdCollectionsCollectionIdDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatabasesDatabaseIdCollectionsCollectionIdDocuments =
  os.putDatabasesDatabaseIdCollectionsCollectionIdDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocuments =
  os.deleteDatabasesDatabaseIdCollectionsCollectionIdDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDatabasesDatabaseIdCollectionsCollectionIdDocuments =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId =
  os.getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId =
  os.putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId =
  os.deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement =
  os.patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getDatabasesDatabaseIdCollectionsCollectionIdIndexes =
  os.getDatabasesDatabaseIdCollectionsCollectionIdIndexes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatabasesDatabaseIdCollectionsCollectionIdIndexes =
  os.postDatabasesDatabaseIdCollectionsCollectionIdIndexes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesKey =
  os.getDatabasesDatabaseIdCollectionsCollectionIdIndexesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey =
  os.deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
