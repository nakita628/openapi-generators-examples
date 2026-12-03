import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyParamSchema, FilterParamSchema, UDPRNResponseSchema } from '../components'

const t = initTRPC.create()

export const udprnRouter = t.router({
  getUdprnUdprn: t.procedure
    .input(
      v.object({
        udprn: v.string(),
        api_key: v.optional(ApiKeyParamSchema),
        filter: v.optional(FilterParamSchema),
      }),
    )
    .output(UDPRNResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
