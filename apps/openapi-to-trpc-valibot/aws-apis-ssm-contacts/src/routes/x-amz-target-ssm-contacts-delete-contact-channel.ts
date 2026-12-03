import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteContactChannelRequestSchema, DeleteContactChannelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeleteContactChannelRouter = t.router({
  postXAmzTargetSSMContactsDeleteContactChannel: t.procedure
    .input(DeleteContactChannelRequestSchema)
    .output(DeleteContactChannelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
