import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeyParamSchema, FilterParamSchema, UDPRNResponseSchema } from '../components'

const t = initTRPC.create()

export const udprnRouter = t.router({
  getUdprnUdprn: t.procedure
    .input(
      z.object({
        udprn: z.string(),
        api_key: ApiKeyParamSchema.exactOptional(),
        filter: FilterParamSchema.exactOptional(),
      }),
    )
    .output(UDPRNResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
