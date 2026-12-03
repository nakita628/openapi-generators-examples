import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateIdentityPoolInputSchema, IdentityPoolSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceCreateIdentityPool: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIdentityPoolInputSchema))
    .output(Schema.toStandardSchemaV1(IdentityPoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
