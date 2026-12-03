import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLayerRequestSchema, CreateLayerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateLayerRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateLayer: t.procedure
    .input(CreateLayerRequestSchema)
    .output(CreateLayerResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
