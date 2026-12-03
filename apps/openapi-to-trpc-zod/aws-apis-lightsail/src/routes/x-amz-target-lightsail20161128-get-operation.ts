import { initTRPC, TRPCError } from '@trpc/server'
import { GetOperationRequestSchema, GetOperationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetOperationRouter = t.router({
  postXAmzTargetLightsail20161128GetOperation: t.procedure
    .input(GetOperationRequestSchema)
    .output(GetOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
