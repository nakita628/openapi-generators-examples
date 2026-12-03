import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('root'))),
          sort: Schema.optionalKey(Schema.Literals(['creationDate', 'title'])),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CollectionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollections: t.procedure
    .input(Schema.toStandardSchemaV1(CollectionCreationSchema))
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection: Schema.String, sharingKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          privacy: Schema.optionalKey(CollectionPrivacySchema),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({ description: 'The title of the collection' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollection: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['creationDate', 'modificationDate', 'title'])),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionScoresScore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          score: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionScoresScore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.String,
          score: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionUntrash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
