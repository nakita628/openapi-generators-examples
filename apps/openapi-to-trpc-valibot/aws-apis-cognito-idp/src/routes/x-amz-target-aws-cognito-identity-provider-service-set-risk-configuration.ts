import { initTRPC, TRPCError } from '@trpc/server'
import {
  SetRiskConfigurationRequestSchema,
  SetRiskConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfigurationRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetRiskConfiguration: t.procedure
    .input(SetRiskConfigurationRequestSchema)
    .output(SetRiskConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
