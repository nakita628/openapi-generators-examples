import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const swatchRouter = t.router({
  getSwatch: t.procedure
    .input(z.object({ color: z.string(), name: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
