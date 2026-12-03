import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionCreationSchema,
  CollectionPrivacySchema,
  CollectionSchema,
  ScoreDetailsSchema,
} from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Collection'],
    summary: 'List the collections',
    description:
      "Use this method to list the user's collections contained in `parent` (by default in the `root` collection).\nIf no sort option is provided, the collections are sorted by `creationDate` `desc`.\n\nNote that this method will not include the `parent` collection in the listing.\nFor example, if you need the details of the `root` collection, you can use `GET /v2/collections/root`.\n",
    successDescription: 'List of collections',
  })
  .input(
    v.object({
      parent: v.optional(v.optional(v.string(), 'root')),
      sort: v.optional(v.picklist(['creationDate', 'title'])),
      direction: v.optional(v.picklist(['asc', 'desc'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      next: v.optional(v.string()),
      previous: v.optional(v.string()),
    }),
  )
  .output(v.array(CollectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollections = os
  .route({
    method: 'POST',
    path: '/collections',
    tags: ['Collection'],
    summary: 'Create a new collection',
    description: 'This method will create a new collection and add it to your `root` collection.\n',
    successDescription: 'Collection created',
  })
  .input(CollectionCreationSchema)
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollection = os
  .route({
    method: 'GET',
    path: '/collections/{collection}',
    tags: ['Collection'],
    summary: 'Get collection details',
    successDescription: 'Collection details',
  })
  .input(v.object({ collection: v.string(), sharingKey: v.optional(v.string()) }))
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCollectionsCollection = os
  .route({
    method: 'PUT',
    path: '/collections/{collection}',
    tags: ['Collection'],
    summary: "Update a collection's metadata",
    successDescription: 'Collection details',
  })
  .input(
    v.object({
      collection: v.string(),
      privacy: v.optional(CollectionPrivacySchema),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description('The title of the collection'),
        ),
      ),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollection = os
  .route({
    method: 'DELETE',
    path: '/collections/{collection}',
    tags: ['Collection'],
    summary: 'Delete the collection',
    description:
      'This method will schedule the deletion of the collection. Until deleted, the collection will be available in the `trash`.\n',
    successStatus: 204,
    successDescription: 'Collection deleted',
  })
  .input(v.object({ collection: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionScores = os
  .route({
    method: 'GET',
    path: '/collections/{collection}/scores',
    tags: ['Collection'],
    summary: 'List the scores contained in a collection',
    description:
      'Use this method to list the scores contained in a collection.\nIf no sort option is provided, the scores are sorted by `modificationDate` `desc`.\n',
    successDescription: 'List of scores',
  })
  .input(
    v.object({
      collection: v.string(),
      sharingKey: v.optional(v.string()),
      sort: v.optional(v.picklist(['creationDate', 'modificationDate', 'title'])),
      direction: v.optional(v.picklist(['asc', 'desc'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      next: v.optional(v.string()),
      previous: v.optional(v.string()),
    }),
  )
  .output(v.array(ScoreDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCollectionsCollectionScoresScore = os
  .route({
    method: 'PUT',
    path: '/collections/{collection}/scores/{score}',
    tags: ['Collection'],
    summary: 'Add a score to the collection',
    description:
      'This operation will add a score to a collection. The default behavior will make the score available across multiple collections.\nYou must have the capability `canAddScores` on the provided `collection` to perform the action.\n',
    successDescription: 'Score details',
  })
  .input(
    v.object({ collection: v.string(), score: v.string(), sharingKey: v.optional(v.string()) }),
  )
  .output(ScoreDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionScoresScore = os
  .route({
    method: 'DELETE',
    path: '/collections/{collection}/scores/{score}',
    tags: ['Collection'],
    summary: 'Delete a score from the collection',
    description:
      'This method will delete a score from the collection. Unlike [`DELETE /scores/{score}`](#operation/deleteScore), this score will not remove the score from your account, but only from the collection.\nThis can be used to *move* a score from one collection to another, or simply remove a score from one collection when this one is contained in multiple collections.\n',
    successStatus: 204,
    successDescription: 'Score removed from the collection',
  })
  .input(
    v.object({ collection: v.string(), score: v.string(), sharingKey: v.optional(v.string()) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionUntrash = os
  .route({
    method: 'POST',
    path: '/collections/{collection}/untrash',
    tags: ['Collection'],
    summary: 'Untrash a collection',
    description:
      'This method will restore the collection by removing it from the `trash` and add it back to the `root` collection.\n',
    successStatus: 204,
    successDescription: 'The score has been untrashed',
  })
  .input(v.object({ collection: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
