import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLogDeliveryConfigurationRequestSchema,
  GetLogDeliveryConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfigurationRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceGetLogDeliveryConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(GetLogDeliveryConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(GetLogDeliveryConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
