import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteContactRequestSchema, DeleteContactResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeleteContactRouter = t.router({
  postXAmzTargetSSMContactsDeleteContact: t.procedure
    .input(DeleteContactRequestSchema)
    .output(DeleteContactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
