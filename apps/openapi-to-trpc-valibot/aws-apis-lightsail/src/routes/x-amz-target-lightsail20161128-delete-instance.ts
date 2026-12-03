import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteInstanceRequestSchema, DeleteInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteInstanceRouter = t.router({
  postXAmzTargetLightsail20161128DeleteInstance: t.procedure
    .input(DeleteInstanceRequestSchema)
    .output(DeleteInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
