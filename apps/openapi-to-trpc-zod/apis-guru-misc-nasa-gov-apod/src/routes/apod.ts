import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apodRouter = t.router({
  getApod: t.procedure
    .input(z.object({ date: z.string().exactOptional(), hd: z.boolean().exactOptional() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
