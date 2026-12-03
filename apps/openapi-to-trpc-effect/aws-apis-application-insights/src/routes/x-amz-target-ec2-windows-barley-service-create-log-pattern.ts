import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLogPatternRequestSchema, CreateLogPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceCreateLogPatternRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceCreateLogPattern: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLogPatternRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLogPatternResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
