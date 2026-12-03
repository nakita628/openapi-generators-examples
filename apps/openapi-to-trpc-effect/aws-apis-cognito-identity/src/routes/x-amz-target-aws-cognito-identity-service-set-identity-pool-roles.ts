import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetIdentityPoolRolesInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRoles: t.procedure
    .input(Schema.toStandardSchemaV1(SetIdentityPoolRolesInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
