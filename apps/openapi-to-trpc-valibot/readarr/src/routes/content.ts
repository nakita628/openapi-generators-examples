import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const contentRouter = t.router({
  getContentPath: t.procedure
    .input(v.object({ path: v.pipe(v.string(), v.regex(/^(?!\/*api\/).*/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
