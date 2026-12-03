import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLayerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeleteLayerRouter = t.router({
  postXAmzTargetOpsWorks20130218DeleteLayer: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLayerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
