import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateIdentityProviderRequestSchema,
  CreateIdentityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIdentityProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateIdentityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
