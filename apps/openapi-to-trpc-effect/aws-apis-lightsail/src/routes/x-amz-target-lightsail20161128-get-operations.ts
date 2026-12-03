import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOperationsRequestSchema, GetOperationsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetOperationsRouter = t.router({
  postXAmzTargetLightsail20161128GetOperations: t.procedure
    .input(Schema.toStandardSchemaV1(GetOperationsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOperationsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
