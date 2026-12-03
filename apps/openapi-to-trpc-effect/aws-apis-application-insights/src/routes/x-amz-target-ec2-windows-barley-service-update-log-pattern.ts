import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateLogPatternRequestSchema, UpdateLogPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceUpdateLogPatternRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceUpdateLogPattern: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLogPatternRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLogPatternResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
