import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MediaRequestSchema, PageInfoSchema } from '../components'

const t = initTRPC.create()

export const requestRouter = t.router({
  getRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [20] }),
          ),
          skip: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0] }),
          ),
          filter: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'all',
                'approved',
                'available',
                'pending',
                'processing',
                'unavailable',
                'failed',
                'deleted',
                'completed',
              ]),
            ),
          ),
          sort: Schema.Literals(['added', 'modified']).pipe(
            Schema.withDecodingDefault(Effect.succeed('added')),
          ),
          requestedBy: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageInfo: Schema.optionalKey(PageInfoSchema),
          results: Schema.optionalKey(Schema.Array(MediaRequestSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaType: Schema.Literals(['movie', 'tv']).annotate({ jsonSchemaExamples: ['movie'] }),
          mediaId: Schema.Number.annotate({ jsonSchemaExamples: [123] }),
          tvdbId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [123] })),
          seasons: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
              Schema.Literal('all'),
            ]),
          ),
          is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          serverId: Schema.optionalKey(Schema.Number),
          profileId: Schema.optionalKey(Schema.Number),
          rootFolder: Schema.optionalKey(Schema.String),
          languageProfileId: Schema.optionalKey(Schema.Number),
          userId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestCount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(Schema.Number),
          movie: Schema.optionalKey(Schema.Number),
          tv: Schema.optionalKey(Schema.Number),
          pending: Schema.optionalKey(Schema.Number),
          approved: Schema.optionalKey(Schema.Number),
          declined: Schema.optionalKey(Schema.Number),
          processing: Schema.optionalKey(Schema.Number),
          available: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MediaRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String,
          mediaType: Schema.Literals(['movie', 'tv']),
          seasons: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
          ),
          is4k: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          serverId: Schema.optionalKey(Schema.Number),
          profileId: Schema.optionalKey(Schema.Number),
          rootFolder: Schema.optionalKey(Schema.String),
          languageProfileId: Schema.optionalKey(Schema.Number),
          userId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestRequestIdRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ requestId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestRequestIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          status: Schema.Literals(['approve', 'decline']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
