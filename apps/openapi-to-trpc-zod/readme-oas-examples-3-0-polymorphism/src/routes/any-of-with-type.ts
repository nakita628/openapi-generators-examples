import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const anyOfWithTypeRouter = t.router({
  postAnyOfWithType: t.procedure
    .input(z.object({ event: z.union([z.string(), z.string()]).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
