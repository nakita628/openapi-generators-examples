import { initTRPC, TRPCError } from '@trpc/server'
import { GetIdInputSchema, GetIdResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetIdRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetId: t.procedure
    .input(GetIdInputSchema)
    .output(GetIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
