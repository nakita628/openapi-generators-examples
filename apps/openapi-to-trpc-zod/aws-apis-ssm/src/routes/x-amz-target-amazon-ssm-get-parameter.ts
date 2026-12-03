import { initTRPC, TRPCError } from '@trpc/server'
import { GetParameterRequestSchema, GetParameterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetParameterRouter = t.router({
  postXAmzTargetAmazonSSMGetParameter: t.procedure
    .input(GetParameterRequestSchema)
    .output(GetParameterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
