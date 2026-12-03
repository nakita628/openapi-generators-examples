import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateUserPoolClientRequestSchema,
  UpdateUserPoolClientResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClient: t.procedure
    .input(UpdateUserPoolClientRequestSchema)
    .output(UpdateUserPoolClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
