import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defaults: Schema.optionalKey(
            Schema.Struct({
              body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              method: Schema.optionalKey(
                Schema.Literals(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
              ),
              path: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\//))),
            }),
          ),
          requests: Schema.Array(
            Schema.Struct({
              body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              method: Schema.optionalKey(
                Schema.Literals(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
              ),
              path: Schema.String.check(Schema.isPattern(/^\//)),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          responses: Schema.Array(
            Schema.Struct({
              body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              path: Schema.String,
              status: Schema.Number.check(Schema.isInt()),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
