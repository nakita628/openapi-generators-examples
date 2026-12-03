import { initTRPC, TRPCError } from '@trpc/server'
import { GetIdentityPoolRolesInputSchema, GetIdentityPoolRolesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRoles: t.procedure
    .input(GetIdentityPoolRolesInputSchema)
    .output(GetIdentityPoolRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
