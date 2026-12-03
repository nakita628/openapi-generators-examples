import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutInvitationConfigurationRequestSchema,
  PutInvitationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessPutInvitationConfigurationRouter = t.router({
  postXAmzTargetAlexaForBusinessPutInvitationConfiguration: t.procedure
    .input(PutInvitationConfigurationRequestSchema)
    .output(PutInvitationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
