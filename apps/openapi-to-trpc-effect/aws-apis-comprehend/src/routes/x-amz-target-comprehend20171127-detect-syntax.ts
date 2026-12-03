import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectSyntaxRequestSchema, DetectSyntaxResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectSyntaxRouter = t.router({
  postXAmzTargetComprehend20171127DetectSyntax: t.procedure
    .input(Schema.toStandardSchemaV1(DetectSyntaxRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectSyntaxResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
