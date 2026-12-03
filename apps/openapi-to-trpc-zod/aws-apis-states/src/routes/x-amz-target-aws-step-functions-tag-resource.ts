import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsTagResourceRouter = t.router({
  postXAmzTargetAWSStepFunctionsTagResource: t.procedure
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
