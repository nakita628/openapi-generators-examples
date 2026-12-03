import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyParamSchema, FilterParamSchema, UMPRNResponseSchema } from '../components'

const t = initTRPC.create()

export const umprnRouter = t.router({
  getUmprnUmprn: t.procedure
    .input(
      v.object({
        umprn: v.string(),
        api_key: v.optional(ApiKeyParamSchema),
        filter: v.optional(FilterParamSchema),
      }),
    )
    .output(UMPRNResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
