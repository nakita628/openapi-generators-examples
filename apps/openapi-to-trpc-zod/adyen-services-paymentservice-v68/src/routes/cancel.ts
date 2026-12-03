import { initTRPC, TRPCError } from '@trpc/server'
import { CancelRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const cancelRouter = t.router({
  postCancel: t.procedure
    .input(CancelRequestSchema)
    .output(ModificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
