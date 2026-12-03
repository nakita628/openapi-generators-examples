import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteIdentityProviderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIdentityProviderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
