import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .input(z.object({ bundles: z.boolean().exactOptional(), plugins: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
