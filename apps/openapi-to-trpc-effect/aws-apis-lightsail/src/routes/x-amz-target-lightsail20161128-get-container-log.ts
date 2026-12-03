import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContainerLogRequestSchema, GetContainerLogResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerLogRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerLog: t.procedure
    .input(Schema.toStandardSchemaV1(GetContainerLogRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContainerLogResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
