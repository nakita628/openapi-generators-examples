import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const categorizedObjectNamesRouter = t.router({
  getCategorizedObjectNames: t.procedure
    .input(z.object({ object_type: z.union([z.string(), z.null()]).exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
