import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminUpdateUserAttributesRequestSchema,
  AdminUpdateUserAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(AdminUpdateUserAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminUpdateUserAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
