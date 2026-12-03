import { initTRPC, TRPCError } from '@trpc/server'
import {
  SetLogDeliveryConfigurationRequestSchema,
  SetLogDeliveryConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfiguration: t.procedure
      .input(SetLogDeliveryConfigurationRequestSchema)
      .output(SetLogDeliveryConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
