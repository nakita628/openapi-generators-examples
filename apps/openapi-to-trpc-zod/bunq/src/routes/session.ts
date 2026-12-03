import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SessionDeleteSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  deleteSessionItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(SessionDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
