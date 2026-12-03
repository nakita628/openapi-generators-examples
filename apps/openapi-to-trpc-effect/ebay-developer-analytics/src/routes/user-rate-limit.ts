import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RateLimitsResponseSchema } from '../components'

const t = initTRPC.create()

export const userRateLimitRouter = t.router({
  getUserRateLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_context: Schema.optionalKey(Schema.String),
          api_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RateLimitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
