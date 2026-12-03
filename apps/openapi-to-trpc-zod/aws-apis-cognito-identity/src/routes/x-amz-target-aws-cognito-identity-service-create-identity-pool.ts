import { initTRPC, TRPCError } from '@trpc/server'
import { CreateIdentityPoolInputSchema, IdentityPoolSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceCreateIdentityPool: t.procedure
    .input(CreateIdentityPoolInputSchema)
    .output(IdentityPoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
