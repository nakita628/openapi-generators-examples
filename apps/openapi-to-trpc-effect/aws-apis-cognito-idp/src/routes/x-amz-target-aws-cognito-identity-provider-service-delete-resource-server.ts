import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourceServerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServer: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourceServerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
