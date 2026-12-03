import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteMessageRouter = t.router({
  postActionDeleteMessage: t.procedure
    .input(z.object({ Action: z.literal('DeleteMessage'), Version: z.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
