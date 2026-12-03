import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const userBadgesJsonRouter = t.router({
  postUserBadgesJson: t.procedure.input(z.union([z.any(), z.any()])).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
