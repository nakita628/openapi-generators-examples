import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionCreationSchema,
  CollectionPrivacySchema,
  CollectionSchema,
  ScoreDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(
      v.object({
        parent: v.optional(v.string(), 'root'),
        sort: v.optional(v.picklist(['creationDate', 'title'])),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
      }),
    )
    .output(v.array(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
    .input(CollectionCreationSchema)
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollection: t.procedure
    .input(v.object({ collection: v.string(), sharingKey: v.optional(v.string()) }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollection: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollection: t.procedure
    .input(v.object({ collection: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionScores: t.procedure
    .input(
      v.object({
        collection: v.string(),
        sharingKey: v.optional(v.string()),
        sort: v.optional(v.picklist(['creationDate', 'modificationDate', 'title'])),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
      }),
    )
    .output(v.array(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionScoresScore: t.procedure
    .input(
      v.object({ collection: v.string(), score: v.string(), sharingKey: v.optional(v.string()) }),
    )
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionScoresScore: t.procedure
    .input(
      v.object({ collection: v.string(), score: v.string(), sharingKey: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionUntrash: t.procedure
    .input(v.object({ collection: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
