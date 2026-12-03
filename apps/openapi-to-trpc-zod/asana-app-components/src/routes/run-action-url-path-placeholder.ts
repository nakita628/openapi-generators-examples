import { initTRPC, TRPCError } from '@trpc/server'
import { RanActionResponseSchema, RunActionRequestSchema } from '../components'

const t = initTRPC.create()

export const runActionUrlPathPlaceholderRouter = t.router({
  postRunActionUrlPathPlaceholder: t.procedure
    .input(RunActionRequestSchema)
    .output(RanActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
