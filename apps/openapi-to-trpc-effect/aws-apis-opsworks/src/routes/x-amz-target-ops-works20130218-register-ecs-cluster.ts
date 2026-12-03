import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterEcsClusterRequestSchema, RegisterEcsClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterEcsClusterRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterEcsCluster: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterEcsClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterEcsClusterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
