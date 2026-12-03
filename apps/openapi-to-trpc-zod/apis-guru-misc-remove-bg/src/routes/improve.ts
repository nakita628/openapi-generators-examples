import { initTRPC, TRPCError } from '@trpc/server'
import { ImprovementProgramJsonSchema } from '../components'

const t = initTRPC.create()

export const improveRouter = t.router({
  postImprove: t.procedure.input(ImprovementProgramJsonSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
