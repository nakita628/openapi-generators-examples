import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const badgeRouter = t.router({
  getBadge: t.procedure.input(v.object({ url: v.pipe(v.string(), v.url()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
