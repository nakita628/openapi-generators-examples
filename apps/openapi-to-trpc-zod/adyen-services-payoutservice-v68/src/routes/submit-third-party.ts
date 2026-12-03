import { initTRPC, TRPCError } from '@trpc/server'
import { SubmitRequestSchema, SubmitResponseSchema } from '../components'

const t = initTRPC.create()

export const submitThirdPartyRouter = t.router({
  postSubmitThirdParty: t.procedure
    .input(SubmitRequestSchema)
    .output(SubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
