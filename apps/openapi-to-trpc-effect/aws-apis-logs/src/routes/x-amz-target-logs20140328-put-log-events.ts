import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutLogEventsRequestSchema, PutLogEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutLogEventsRouter = t.router({
  postXAmzTargetLogs20140328PutLogEvents: t.procedure
    .input(Schema.toStandardSchemaV1(PutLogEventsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutLogEventsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
