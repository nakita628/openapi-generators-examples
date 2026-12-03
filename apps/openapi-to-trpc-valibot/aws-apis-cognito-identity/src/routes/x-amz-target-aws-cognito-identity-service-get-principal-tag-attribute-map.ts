import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetPrincipalTagAttributeMapInputSchema,
  GetPrincipalTagAttributeMapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMap: t.procedure
    .input(GetPrincipalTagAttributeMapInputSchema)
    .output(GetPrincipalTagAttributeMapResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
