import { initTRPC, TRPCError } from '@trpc/server'
import { DefenseReasonsRequestSchema, DefenseReasonsResponseSchema } from '../components'

const t = initTRPC.create()

export const retrieveApplicableDefenseReasonsRouter = t.router({
  postRetrieveApplicableDefenseReasons: t.procedure
    .input(DefenseReasonsRequestSchema)
    .output(DefenseReasonsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
