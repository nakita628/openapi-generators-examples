import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteIdentityPoolInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPool: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIdentityPoolInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
