import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateIdentityProviderRequestSchema,
  UpdateIdentityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateIdentityProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateIdentityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
