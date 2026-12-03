import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IdentityPoolSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPool: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityPoolSchema))
    .output(Schema.toStandardSchemaV1(IdentityPoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
