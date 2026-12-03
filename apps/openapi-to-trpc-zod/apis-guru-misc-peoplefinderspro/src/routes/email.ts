import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const emailRouter = t.router({
  postEmailEnrich: t.procedure
    .input(z.object({ Email: z.string().exactOptional() }).meta({ examples: [{ Email: '' }] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
