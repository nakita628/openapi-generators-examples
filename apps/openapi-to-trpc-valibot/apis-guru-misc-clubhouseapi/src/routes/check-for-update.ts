import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const checkForUpdateRouter = t.router({
  getCheckForUpdate: t.procedure
    .input(v.partial(v.object({ is_testflight: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
