import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteContactRequestSchema, DeleteContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteContactRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteContact: t.procedure
    .input(DeleteContactRequestSchema)
    .output(DeleteContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
