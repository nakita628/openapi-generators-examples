import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnalyzeIDRequestSchema, AnalyzeIDResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractAnalyzeIDRouter = t.router({
  postXAmzTargetTextractAnalyzeID: t.procedure
    .input(Schema.toStandardSchemaV1(AnalyzeIDRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyzeIDResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
