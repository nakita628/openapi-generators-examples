import { initTRPC, TRPCError } from '@trpc/server'
import { GetContactChannelRequestSchema, GetContactChannelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetContactChannelRouter = t.router({
  postXAmzTargetSSMContactsGetContactChannel: t.procedure
    .input(GetContactChannelRequestSchema)
    .output(GetContactChannelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
