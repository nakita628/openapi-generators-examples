import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetInvitationConfigurationRequestSchema,
  GetInvitationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetInvitationConfigurationRouter = t.router({
  postXAmzTargetAlexaForBusinessGetInvitationConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetInvitationConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInvitationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
