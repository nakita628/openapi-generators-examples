import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const providersJsonRouter = t.router({
  getProvidersJson: t.procedure
    .output(z.object({ data: z.array(z.string().min(1)).min(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
