import { initTRPC, TRPCError } from '@trpc/server'
import { PutParameterRequestSchema, PutParameterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMPutParameterRouter = t.router({
  postXAmzTargetAmazonSSMPutParameter: t.procedure
    .input(PutParameterRequestSchema)
    .output(PutParameterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
