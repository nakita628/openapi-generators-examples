import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchDetectSyntaxRequestSchema, BatchDetectSyntaxResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectSyntaxRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectSyntax: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDetectSyntaxRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDetectSyntaxResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
