import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateResourceServerRequestSchema,
  UpdateResourceServerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServer: t.procedure
    .input(UpdateResourceServerRequestSchema)
    .output(UpdateResourceServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
