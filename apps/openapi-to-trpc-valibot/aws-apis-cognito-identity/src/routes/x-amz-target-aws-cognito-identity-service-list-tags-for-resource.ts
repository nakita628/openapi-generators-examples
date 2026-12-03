import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceListTagsForResourceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceListTagsForResource: t.procedure
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
