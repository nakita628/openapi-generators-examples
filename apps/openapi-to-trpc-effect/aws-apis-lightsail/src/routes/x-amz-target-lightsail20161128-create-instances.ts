import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateInstancesRequestSchema, CreateInstancesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateInstancesRouter = t.router({
  postXAmzTargetLightsail20161128CreateInstances: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInstancesRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInstancesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
