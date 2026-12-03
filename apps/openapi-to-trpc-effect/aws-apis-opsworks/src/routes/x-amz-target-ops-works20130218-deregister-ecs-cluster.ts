import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterEcsClusterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeregisterEcsClusterRouter = t.router({
  postXAmzTargetOpsWorks20130218DeregisterEcsCluster: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterEcsClusterRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
