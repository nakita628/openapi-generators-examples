import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateUserPoolClientRequestSchema,
  CreateUserPoolClientResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClient: t.procedure
    .input(CreateUserPoolClientRequestSchema)
    .output(CreateUserPoolClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
