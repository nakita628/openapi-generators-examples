import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        parent: z.string().default('root').exactOptional(),
        sort: z.enum(['creationDate', 'title']).exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    )
    .output(z.array(CollectionSchema))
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
    .input(z.object({ collection: z.string(), sharingKey: z.string().exactOptional() }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollection: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollection: t.procedure
    .input(z.object({ collection: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionScores: t.procedure
    .input(
      z.object({
        collection: z.string(),
        sharingKey: z.string().exactOptional(),
        sort: z.enum(['creationDate', 'modificationDate', 'title']).exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionScoresScore: t.procedure
    .input(
      z.object({
        collection: z.string(),
        score: z.string(),
        sharingKey: z.string().exactOptional(),
      }),
    )
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionScoresScore: t.procedure
    .input(
      z.object({
        collection: z.string(),
        score: z.string(),
        sharingKey: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionUntrash: t.procedure
    .input(z.object({ collection: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
