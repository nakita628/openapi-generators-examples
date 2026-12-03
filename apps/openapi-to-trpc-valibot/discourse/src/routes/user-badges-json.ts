import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const userBadgesJsonRouter = t.router({
  postUserBadgesJson: t.procedure.input(v.union([v.any(), v.any()])).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
