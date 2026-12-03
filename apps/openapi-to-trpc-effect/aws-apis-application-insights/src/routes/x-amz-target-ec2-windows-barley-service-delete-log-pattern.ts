import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLogPatternRequestSchema, DeleteLogPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDeleteLogPatternRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDeleteLogPattern: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLogPatternRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLogPatternResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
