import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLayerRequestSchema, CreateLayerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateLayerRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateLayer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLayerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLayerResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
