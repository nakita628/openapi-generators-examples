import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FeedIdSchema, FeedSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ feeds: Schema.Array(FeedSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
          enabled: Schema.Boolean,
          importTags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsFeedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema })))
    .output(Schema.toStandardSchemaV1(FeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeedsFeedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFeedsFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feedId: FeedIdSchema,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          importTags: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFeedIdFetch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ feedId: FeedIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
