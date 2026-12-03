import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeactivateContactChannelRequestSchema,
  DeactivateContactChannelResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeactivateContactChannelRouter = t.router({
  postXAmzTargetSSMContactsDeactivateContactChannel: t.procedure
    .input(DeactivateContactChannelRequestSchema)
    .output(DeactivateContactChannelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
