import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetIdentityProviderByIdentifierRequestSchema,
  GetIdentityProviderByIdentifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifier: t.procedure
      .input(Schema.toStandardSchemaV1(GetIdentityProviderByIdentifierRequestSchema))
      .output(Schema.toStandardSchemaV1(GetIdentityProviderByIdentifierResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
