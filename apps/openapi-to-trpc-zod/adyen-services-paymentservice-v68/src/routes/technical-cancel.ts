import { initTRPC, TRPCError } from '@trpc/server'
import { ModificationResultSchema, TechnicalCancelRequestSchema } from '../components'

const t = initTRPC.create()

export const technicalCancelRouter = t.router({
  postTechnicalCancel: t.procedure
    .input(TechnicalCancelRequestSchema)
    .output(ModificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
