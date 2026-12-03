import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOperationRequestSchema, GetOperationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetOperationRouter = t.router({
  postXAmzTargetLightsail20161128GetOperation: t.procedure
    .input(Schema.toStandardSchemaV1(GetOperationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOperationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
