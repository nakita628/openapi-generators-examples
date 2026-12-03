import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetUICustomizationRequestSchema, GetUICustomizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomization: t.procedure
    .input(Schema.toStandardSchemaV1(GetUICustomizationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUICustomizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
