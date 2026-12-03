import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstanceStateRequestSchema, GetInstanceStateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceStateRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceState: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceStateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
