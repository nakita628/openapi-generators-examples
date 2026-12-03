import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetIdentityPoolRolesInputSchema, GetIdentityPoolRolesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRoles: t.procedure
    .input(Schema.toStandardSchemaV1(GetIdentityPoolRolesInputSchema))
    .output(Schema.toStandardSchemaV1(GetIdentityPoolRolesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
