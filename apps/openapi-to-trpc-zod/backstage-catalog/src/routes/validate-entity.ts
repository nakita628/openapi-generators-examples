import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const validateEntityRouter = t.router({
  postValidateEntity: t.procedure
    .input(z.object({ location: z.string(), entity: z.record(z.string(), z.any()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
