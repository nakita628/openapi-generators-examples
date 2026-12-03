import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRateLimitsResponseSchema } from '../components'

const t = initTRPC.create()

export const rateLimitsRouter = t.router({
  getRateLimits: t.procedure
    .output(Schema.toStandardSchemaV1(GetRateLimitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
