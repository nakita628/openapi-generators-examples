import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.input(v.object({ path: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPath: t.procedure
    .input(v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
