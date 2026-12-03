import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SetPrincipalTagAttributeMapInputSchema,
  SetPrincipalTagAttributeMapResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMap: t.procedure
    .input(Schema.toStandardSchemaV1(SetPrincipalTagAttributeMapInputSchema))
    .output(Schema.toStandardSchemaV1(SetPrincipalTagAttributeMapResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
