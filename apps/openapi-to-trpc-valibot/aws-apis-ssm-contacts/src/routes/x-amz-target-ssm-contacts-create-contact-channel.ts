import { initTRPC, TRPCError } from '@trpc/server'
import { CreateContactChannelRequestSchema, CreateContactChannelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsCreateContactChannelRouter = t.router({
  postXAmzTargetSSMContactsCreateContactChannel: t.procedure
    .input(CreateContactChannelRequestSchema)
    .output(CreateContactChannelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
