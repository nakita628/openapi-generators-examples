import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateUserPoolClientRequestSchema,
  UpdateUserPoolClientResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClient: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserPoolClientRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserPoolClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
