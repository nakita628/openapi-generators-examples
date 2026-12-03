import { initTRPC, TRPCError } from '@trpc/server'
import { AdjustAuthorisationRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const adjustAuthorisationRouter = t.router({
  postAdjustAuthorisation: t.procedure
    .input(AdjustAuthorisationRequestSchema)
    .output(ModificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
