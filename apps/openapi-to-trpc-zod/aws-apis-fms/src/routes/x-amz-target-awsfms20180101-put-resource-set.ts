import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourceSetRequestSchema, PutResourceSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutResourceSetRouter = t.router({
  postXAmzTargetAWSFMS20180101PutResourceSet: t.procedure
    .input(PutResourceSetRequestSchema)
    .output(PutResourceSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
