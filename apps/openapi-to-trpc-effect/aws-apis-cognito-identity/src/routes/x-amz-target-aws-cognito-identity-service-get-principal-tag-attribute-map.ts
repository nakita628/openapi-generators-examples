import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetPrincipalTagAttributeMapInputSchema,
  GetPrincipalTagAttributeMapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMap: t.procedure
    .input(Schema.toStandardSchemaV1(GetPrincipalTagAttributeMapInputSchema))
    .output(Schema.toStandardSchemaV1(GetPrincipalTagAttributeMapResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
