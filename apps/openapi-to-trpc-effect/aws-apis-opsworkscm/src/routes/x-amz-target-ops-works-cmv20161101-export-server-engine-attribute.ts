import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportServerEngineAttributeRequestSchema,
  ExportServerEngineAttributeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttribute: t.procedure
    .input(Schema.toStandardSchemaV1(ExportServerEngineAttributeRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportServerEngineAttributeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
