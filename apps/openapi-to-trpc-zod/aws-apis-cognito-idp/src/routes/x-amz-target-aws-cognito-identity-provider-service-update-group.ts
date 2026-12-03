import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGroupRequestSchema, UpdateGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroup: t.procedure
    .input(UpdateGroupRequestSchema)
    .output(UpdateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
