import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateContactRequestSchema, UpdateContactResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsUpdateContactRouter = t.router({
  postXAmzTargetSSMContactsUpdateContact: t.procedure
    .input(UpdateContactRequestSchema)
    .output(UpdateContactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
