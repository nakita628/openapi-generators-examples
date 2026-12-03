import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstancesRequestSchema, GetInstancesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstancesRouter = t.router({
  postXAmzTargetLightsail20161128GetInstances: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstancesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstancesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
