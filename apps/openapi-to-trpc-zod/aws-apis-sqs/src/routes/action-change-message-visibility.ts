import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionChangeMessageVisibilityRouter = t.router({
  postActionChangeMessageVisibility: t.procedure
    .input(
      z.object({ Action: z.literal('ChangeMessageVisibility'), Version: z.literal('2012-11-05') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
