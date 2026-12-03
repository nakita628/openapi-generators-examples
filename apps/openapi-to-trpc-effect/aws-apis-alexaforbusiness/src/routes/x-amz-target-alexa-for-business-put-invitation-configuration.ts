import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutInvitationConfigurationRequestSchema,
  PutInvitationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessPutInvitationConfigurationRouter = t.router({
  postXAmzTargetAlexaForBusinessPutInvitationConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(PutInvitationConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(PutInvitationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
