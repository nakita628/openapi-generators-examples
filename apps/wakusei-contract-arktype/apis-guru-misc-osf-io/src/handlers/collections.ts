import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollections = os.getCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollections = os.postCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionId = os.getCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCollectionsCollectionId = os.deleteCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCollectionsCollectionIdCollectedMetadata =
  os.getCollectionsCollectionIdCollectedMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsCollectionIdCollectedMetadata =
  os.postCollectionsCollectionIdCollectedMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionIdCollectedMetadataCgmId =
  os.getCollectionsCollectionIdCollectedMetadataCgmId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsCollectionIdCollectedMetadataCgmId =
  os.postCollectionsCollectionIdCollectedMetadataCgmId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCollectionsCollectionIdCollectedMetadataCgmId =
  os.deleteCollectionsCollectionIdCollectedMetadataCgmId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects =
  os.getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects =
  os.postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getCollectionsCollectionIdCollectedMetadataCgmIdSubjects =
  os.getCollectionsCollectionIdCollectedMetadataCgmIdSubjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionIdLinkedNodes =
  os.getCollectionsCollectionIdLinkedNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionIdLinkedNodesRelationships =
  os.getCollectionsCollectionIdLinkedNodesRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsCollectionIdLinkedNodesRelationships =
  os.postCollectionsCollectionIdLinkedNodesRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCollectionsCollectionIdLinkedNodesRelationships =
  os.deleteCollectionsCollectionIdLinkedNodesRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionIdLinkedPreprints =
  os.getCollectionsCollectionIdLinkedPreprints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionIdLinkedRegistrations =
  os.getCollectionsCollectionIdLinkedRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionIdLinkedRegistrationsRelationships =
  os.getCollectionsCollectionIdLinkedRegistrationsRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsCollectionIdLinkedRegistrationsRelationships =
  os.postCollectionsCollectionIdLinkedRegistrationsRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCollectionsCollectionIdLinkedRegistrationsRelationships =
  os.deleteCollectionsCollectionIdLinkedRegistrationsRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
