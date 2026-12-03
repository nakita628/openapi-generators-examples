import { initTRPC, TRPCError } from '@trpc/server'
import { GetParametersRequestSchema, GetParametersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetParametersRouter = t.router({
  postXAmzTargetAmazonSSMGetParameters: t.procedure
    .input(GetParametersRequestSchema)
    .output(GetParametersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
