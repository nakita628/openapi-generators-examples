import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteUserAttributesRequestSchema,
  DeleteUserAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUserAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
