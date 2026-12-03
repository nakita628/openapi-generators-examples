import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossaryPageNameMediaTypeExtension: t.procedure
    .input(z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
