import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const logoutRouter = t.router({
  postLogout: t.procedure
    .input(v.partial(v.object({ scope: v.picklist(['global', 'local', 'others']) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
