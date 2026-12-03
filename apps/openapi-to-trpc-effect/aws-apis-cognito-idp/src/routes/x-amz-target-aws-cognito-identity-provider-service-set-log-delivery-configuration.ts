import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SetLogDeliveryConfigurationRequestSchema,
  SetLogDeliveryConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfigurationRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceSetLogDeliveryConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(SetLogDeliveryConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(SetLogDeliveryConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
