import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      parent: z.string().default('root').exactOptional(),
      sort: z.enum(['creationDate', 'title']).exactOptional(),
      direction: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      next: z.string().exactOptional(),
      previous: z.string().exactOptional(),
    }),
  )
  .output(z.array(CollectionSchema))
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
  .input(z.object({ collection: z.string(), sharingKey: z.string().exactOptional() }))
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
    z.object({
      collection: z.string(),
      privacy: CollectionPrivacySchema.exactOptional(),
      title: z
        .string()
        .min(1)
        .max(300)
        .meta({ description: 'The title of the collection' })
        .exactOptional(),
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
  .input(z.object({ collection: z.string() }))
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
    z.object({
      collection: z.string(),
      sharingKey: z.string().exactOptional(),
      sort: z.enum(['creationDate', 'modificationDate', 'title']).exactOptional(),
      direction: z.enum(['asc', 'desc']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      next: z.string().exactOptional(),
      previous: z.string().exactOptional(),
    }),
  )
  .output(z.array(ScoreDetailsSchema))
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
    z.object({ collection: z.string(), score: z.string(), sharingKey: z.string().exactOptional() }),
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
    z.object({ collection: z.string(), score: z.string(), sharingKey: z.string().exactOptional() }),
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
  .input(z.object({ collection: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
