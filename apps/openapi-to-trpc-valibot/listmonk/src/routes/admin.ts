import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminReload: t.procedure.output(v.partial(v.object({ data: v.boolean() }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
