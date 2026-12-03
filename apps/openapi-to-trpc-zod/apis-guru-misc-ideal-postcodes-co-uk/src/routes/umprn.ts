import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeyParamSchema, FilterParamSchema, UMPRNResponseSchema } from '../components'

const t = initTRPC.create()

export const umprnRouter = t.router({
  getUmprnUmprn: t.procedure
    .input(
      z.object({
        umprn: z.string(),
        api_key: ApiKeyParamSchema.exactOptional(),
        filter: FilterParamSchema.exactOptional(),
      }),
    )
    .output(UMPRNResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
