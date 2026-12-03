import { initTRPC, TRPCError } from '@trpc/server'
import { CreateContactRequestSchema, CreateContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateContactRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateContact: t.procedure
    .input(CreateContactRequestSchema)
    .output(CreateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
