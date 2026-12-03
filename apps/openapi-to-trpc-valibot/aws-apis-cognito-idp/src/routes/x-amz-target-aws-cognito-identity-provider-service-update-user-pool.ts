import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateUserPoolRequestSchema, UpdateUserPoolResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPool: t.procedure
    .input(UpdateUserPoolRequestSchema)
    .output(UpdateUserPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
