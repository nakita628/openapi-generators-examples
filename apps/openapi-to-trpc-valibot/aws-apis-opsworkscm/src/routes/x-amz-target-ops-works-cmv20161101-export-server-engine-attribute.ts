import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportServerEngineAttributeRequestSchema,
  ExportServerEngineAttributeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttribute: t.procedure
    .input(ExportServerEngineAttributeRequestSchema)
    .output(ExportServerEngineAttributeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
