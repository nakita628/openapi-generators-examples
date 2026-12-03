import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TestEventPatternRequestSchema, TestEventPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsTestEventPatternRouter = t.router({
  postXAmzTargetAWSEventsTestEventPattern: t.procedure
    .input(Schema.toStandardSchemaV1(TestEventPatternRequestSchema))
    .output(Schema.toStandardSchemaV1(TestEventPatternResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
