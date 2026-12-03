import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const clientRouter = t.router({
  getClientConfigureGet: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientConfigureSet: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
