import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetInvitationConfigurationRequestSchema,
  GetInvitationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetInvitationConfigurationRouter = t.router({
  postXAmzTargetAlexaForBusinessGetInvitationConfiguration: t.procedure
    .input(GetInvitationConfigurationRequestSchema)
    .output(GetInvitationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
