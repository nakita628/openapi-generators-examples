import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateUserPoolRequestSchema, UpdateUserPoolResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPool: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserPoolRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserPoolResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
