import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FeedConnectionSchema, FeedConnectionsSchema } from '../components'

const t = initTRPC.create()

export const FeedConnectionsRouter = t.router({
  getFeedConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedConnectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedConnections: t.procedure
    .input(Schema.toStandardSchemaV1(FeedConnectionsSchema))
    .output(Schema.toStandardSchemaV1(FeedConnectionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedConnectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(FeedConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedConnectionsDeleteRequests: t.procedure
    .input(Schema.toStandardSchemaV1(FeedConnectionsSchema))
    .output(Schema.toStandardSchemaV1(FeedConnectionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
