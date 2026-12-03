import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGroupRequestSchema, CreateGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
