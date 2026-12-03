import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceInputSchema, TagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceTagResourceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceTagResource: t.procedure
    .input(TagResourceInputSchema)
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
