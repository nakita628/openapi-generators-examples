import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GlobalSignOutRequestSchema, GlobalSignOutResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOut: t.procedure
    .input(Schema.toStandardSchemaV1(GlobalSignOutRequestSchema))
    .output(Schema.toStandardSchemaV1(GlobalSignOutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
