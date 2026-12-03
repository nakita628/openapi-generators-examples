import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections/',
    tags: ['Collections'],
    summary: 'List all Collections',
    description:
      'Retrieves a list collections, either public or related to the user\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollections = os
  .route({
    method: 'POST',
    path: '/collections/',
    tags: ['Collections'],
    summary: 'Create a Collection',
    description:
      'Retrieves a list collections, either public or related to the user\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    successStatus: 201,
  })
  .input(
    v.pipe(
      v.object({}),
      v.metadata({
        examples: [
          { data: { attributes: { title: 'An Excellent Collection Title' }, type: 'collections' } },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/',
    tags: ['Collections'],
    summary: 'Retrieve a Collection',
    description:
      'Retrieves a collection, if the user has appropriate permissions.\n\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/collections/{collection_id}/',
    tags: ['Collections'],
    summary: 'Delete a Collection',
    description:
      'Deletes a collection, if the user has appropriate permissions.\n#### Permissions\nUsers must have write permissions on a collection in order to delete it\n#### Returns\nNothing is returned in the body',
    successStatus: 204,
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdCollectedMetadata = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/collected_metadata/',
    tags: ['Collections'],
    summary: 'Retrieve a list of collected metadata for a collection',
    description:
      'List of user created metadata for entities within a collection.\n#### Permissions\nIn order to view this metadata it must be public or a user must have read permissions for collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdCollectedMetadata = os
  .route({
    method: 'POST',
    path: '/collections/{collection_id}/collected_metadata/',
    tags: ['Collections'],
    summary: 'Add Metadata or Subjects to a Entity in a Collection',
    description:
      'List of user created metadata for entities within a collection.\n#### Permissions\nTo edit this collection a user must have collections write permissions\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    successStatus: 201,
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdCollectedMetadataCgmId = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/collected_metadata/{cgm_id}',
    tags: ['Collections'],
    summary: 'Retrieve Specific Metadata for a Collection',
    description:
      '\n#### Permissions\nIn order to view this metadata it must be public or a user must have read permissions for collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
  })
  .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdCollectedMetadataCgmId = os
  .route({
    method: 'POST',
    path: '/collections/{collection_id}/collected_metadata/{cgm_id}',
    tags: ['Collections'],
    summary: 'Add Metadata or Subjects to an Entity in a Collection',
    description:
      'List of user created metadata for entities within a collection.\n#### Permissions\nTo edit this collection a user must have collections write permissions\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    successStatus: 201,
  })
  .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionIdCollectedMetadataCgmId = os
  .route({
    method: 'DELETE',
    path: '/collections/{collection_id}/collected_metadata/{cgm_id}',
    tags: ['Collections'],
    summary: 'Delete Collection Metadata from entitiy',
    description:
      '\n#### Permissions\nOnly a user with collection admin permissions can delete collected metadata\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    successStatus: 204,
    successDescription: 'NO CONTENT',
  })
  .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/collected_metadata/{cgm_id}/relationships/subjects/',
    tags: ['Collections'],
    summary: 'Retrieve subject metadata for a specific piece of metadata in a collection',
    description:
      '\n#### Permissions\nThis is public for a logged out user when an entity is public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects = os
  .route({
    method: 'POST',
    path: '/collections/{collection_id}/collected_metadata/{cgm_id}/relationships/subjects/',
    tags: ['Collections'],
    summary: 'Update subjects for a specific piece of metadata in a collection',
    description:
      '\n#### Permissions\nThis is editable for a user with a write permission for this collection.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    successStatus: 201,
  })
  .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdCollectedMetadataCgmIdSubjects = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/collected_metadata/{cgm_id}/subjects/',
    tags: ['Collections'],
    summary: 'Retrieve subject data for a specific piece of metadata info for a collection',
    description:
      '\n#### Permissions\nIn order to view these subject it must be a public collection or a user must have read permissions for collection.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error, other then permissions errors.',
  })
  .input(v.object({ collection_id: v.string(), cgm_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdLinkedNodes = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/linked_nodes',
    tags: ['Collections'],
    summary: 'List All Linked Nodes for a Collection',
    description:
      'List of all nodes linked to the given collection.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdLinkedNodesRelationships = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/linked_nodes/relationships/',
    tags: ['Collections'],
    summary: 'Give a Sparse List of Node Ids',
    description:
      'List of all the node ids linked to the given collection.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdLinkedNodesRelationships = os
  .route({
    method: 'POST',
    path: '/collections/{collection_id}/linked_nodes/relationships/',
    tags: ['Collections'],
    summary: 'Link Nodes to Collection',
    description:
      'This endpoint allow users to a add a node to a collection by issuing a POST request.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    successStatus: 201,
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionIdLinkedNodesRelationships = os
  .route({
    method: 'DELETE',
    path: '/collections/{collection_id}/linked_nodes/relationships/',
    tags: ['Collections'],
    summary: 'Remove Nodes From Collection',
    description:
      '\nThis removes associated nodes from a collection\n#### Permissions\nAny user with write permissions on this collection should be to remove nodes from this collection.\n#### Returns\nNothing in the response body.',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdLinkedPreprints = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/linked_preprints/',
    tags: ['Collections'],
    summary: 'List All Linked Preprints for a Collection',
    description:
      'List of all preprints linked to the given collection.\n#### Permissions\nThis returns all public preprints associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdLinkedRegistrations = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/linked_registrations/',
    tags: ['Collections'],
    summary: 'List All Linked Registrations for a Collection',
    description:
      'List of all registrations linked to the given collection.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionIdLinkedRegistrationsRelationships = os
  .route({
    method: 'GET',
    path: '/collections/{collection_id}/linked_registrations/relationships/',
    tags: ['Collections'],
    summary: 'Give a Sparse List of Registrations Ids',
    description:
      'List of all the registration ids linked to the given collection.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdLinkedRegistrationsRelationships = os
  .route({
    method: 'POST',
    path: '/collections/{collection_id}/linked_registrations/relationships/',
    tags: ['Collections'],
    summary: 'Link Registrations to Collection',
    description:
      'This endpoint allow users to a add a registration to a collection by issuing a POST request.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
    successStatus: 201,
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionIdLinkedRegistrationsRelationships = os
  .route({
    method: 'DELETE',
    path: '/collections/{collection_id}/linked_registrations/relationships/',
    tags: ['Collections'],
    summary: 'Remove Registrations From Collection',
    description:
      '\nThis removes associated registrations from a collection\n#### Permissions\nAny user with write permissions on this collection should be to remove registrations from this collection.\n#### Returns\nNothing in the response body.',
  })
  .input(v.object({ collection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
