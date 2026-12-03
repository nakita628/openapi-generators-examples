import { initTRPC, TRPCError } from '@trpc/server'
import {
  SetPrincipalTagAttributeMapInputSchema,
  SetPrincipalTagAttributeMapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMap: t.procedure
    .input(SetPrincipalTagAttributeMapInputSchema)
    .output(SetPrincipalTagAttributeMapResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
