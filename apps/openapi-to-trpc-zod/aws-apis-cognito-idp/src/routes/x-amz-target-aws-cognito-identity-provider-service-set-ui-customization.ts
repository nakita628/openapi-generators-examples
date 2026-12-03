import { initTRPC, TRPCError } from '@trpc/server'
import { SetUICustomizationRequestSchema, SetUICustomizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomization: t.procedure
    .input(SetUICustomizationRequestSchema)
    .output(SetUICustomizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
