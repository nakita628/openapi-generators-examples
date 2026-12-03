import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateSoftwareTokenRequestSchema,
  AssociateSoftwareTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareToken: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateSoftwareTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateSoftwareTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
