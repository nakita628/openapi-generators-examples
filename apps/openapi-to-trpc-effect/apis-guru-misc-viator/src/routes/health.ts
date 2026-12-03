import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthCheck: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allGood: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: '**indicator**: `true` signifies health',
            }),
          ),
          capiOk: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: '**indicator**: `true` signifies health',
            }),
          ),
          dbOk: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: '**indicator**: `true` signifies health',
            }),
          ),
          memcachedOk: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: '**indicator**: `true` signifies health',
            }),
          ),
          message: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                '**natural-language description** of any issues regarding the health of the API',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
