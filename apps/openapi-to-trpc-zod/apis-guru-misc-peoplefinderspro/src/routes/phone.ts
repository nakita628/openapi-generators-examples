import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const phoneRouter = t.router({
  postPhoneEnrich: t.procedure
    .input(z.object({ Phone: z.string().exactOptional() }).meta({ examples: [{ Phone: '' }] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
