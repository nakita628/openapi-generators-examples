import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateContactChannelRequestSchema, UpdateContactChannelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsUpdateContactChannelRouter = t.router({
  postXAmzTargetSSMContactsUpdateContactChannel: t.procedure
    .input(UpdateContactChannelRequestSchema)
    .output(UpdateContactChannelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
