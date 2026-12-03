import { initTRPC, TRPCError } from '@trpc/server'
import { AdminCreateUserRequestSchema, AdminCreateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUser: t.procedure
    .input(AdminCreateUserRequestSchema)
    .output(AdminCreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
