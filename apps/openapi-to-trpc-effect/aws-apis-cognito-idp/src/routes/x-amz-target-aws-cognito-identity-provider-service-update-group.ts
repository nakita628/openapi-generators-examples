import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGroupRequestSchema, UpdateGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
