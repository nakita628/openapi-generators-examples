import { initTRPC, TRPCError } from '@trpc/server'
import { CreateContactRequestSchema, CreateContactResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsCreateContactRouter = t.router({
  postXAmzTargetSSMContactsCreateContact: t.procedure
    .input(CreateContactRequestSchema)
    .output(CreateContactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
