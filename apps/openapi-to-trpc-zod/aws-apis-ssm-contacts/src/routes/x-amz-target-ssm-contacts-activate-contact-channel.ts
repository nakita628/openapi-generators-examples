import { initTRPC, TRPCError } from '@trpc/server'
import {
  ActivateContactChannelRequestSchema,
  ActivateContactChannelResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsActivateContactChannelRouter = t.router({
  postXAmzTargetSSMContactsActivateContactChannel: t.procedure
    .input(ActivateContactChannelRequestSchema)
    .output(ActivateContactChannelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
