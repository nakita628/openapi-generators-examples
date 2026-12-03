import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetUICustomizationRequestSchema, SetUICustomizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomization: t.procedure
    .input(Schema.toStandardSchemaV1(SetUICustomizationRequestSchema))
    .output(Schema.toStandardSchemaV1(SetUICustomizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
