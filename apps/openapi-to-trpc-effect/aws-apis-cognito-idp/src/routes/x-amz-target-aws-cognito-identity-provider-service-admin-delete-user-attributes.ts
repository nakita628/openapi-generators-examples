import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminDeleteUserAttributesRequestSchema,
  AdminDeleteUserAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(AdminDeleteUserAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminDeleteUserAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
