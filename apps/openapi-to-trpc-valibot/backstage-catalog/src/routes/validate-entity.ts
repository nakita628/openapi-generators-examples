import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const validateEntityRouter = t.router({
  postValidateEntity: t.procedure
    .input(v.object({ location: v.string(), entity: v.record(v.string(), v.any()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
