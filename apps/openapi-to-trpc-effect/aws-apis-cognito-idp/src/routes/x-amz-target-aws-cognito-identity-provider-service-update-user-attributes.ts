import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateUserAttributesRequestSchema,
  UpdateUserAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
