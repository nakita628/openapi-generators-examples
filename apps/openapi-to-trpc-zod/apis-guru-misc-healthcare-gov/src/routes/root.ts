import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPageNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStateNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
