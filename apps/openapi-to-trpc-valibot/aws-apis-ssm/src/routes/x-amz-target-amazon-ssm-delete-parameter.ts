import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteParameterRequestSchema, DeleteParameterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteParameterRouter = t.router({
  postXAmzTargetAmazonSSMDeleteParameter: t.procedure
    .input(DeleteParameterRequestSchema)
    .output(DeleteParameterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
