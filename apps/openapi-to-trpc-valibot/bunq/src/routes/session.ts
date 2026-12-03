import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SessionDeleteSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  deleteSessionItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(SessionDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
