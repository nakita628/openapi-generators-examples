import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLogDeliveryConfigurationRequestSchema,
  GetLogDeliveryConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfiguration: t.procedure
      .input(GetLogDeliveryConfigurationRequestSchema)
      .output(GetLogDeliveryConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
