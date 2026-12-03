import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGroupRequestSchema, GetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
