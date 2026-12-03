import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddCustomAttributesRequestSchema, AddCustomAttributesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(AddCustomAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(AddCustomAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
