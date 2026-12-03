import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SetRiskConfigurationRequestSchema,
  SetRiskConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(SetRiskConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(SetRiskConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
