import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUserPoolRequestSchema, CreateUserPoolResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPool: t.procedure
    .input(CreateUserPoolRequestSchema)
    .output(CreateUserPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
