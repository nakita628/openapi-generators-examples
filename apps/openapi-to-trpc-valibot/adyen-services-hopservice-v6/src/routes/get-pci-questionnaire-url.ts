import { initTRPC, TRPCError } from '@trpc/server'
import { GetPciUrlRequestSchema, GetPciUrlResponseSchema } from '../components'

const t = initTRPC.create()

export const getPciQuestionnaireUrlRouter = t.router({
  postGetPciQuestionnaireUrl: t.procedure
    .input(GetPciUrlRequestSchema)
    .output(GetPciUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
