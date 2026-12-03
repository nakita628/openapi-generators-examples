import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutDestinationRequestSchema, PutDestinationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutDestinationRouter = t.router({
  postXAmzTargetLogs20140328PutDestination: t.procedure
    .input(Schema.toStandardSchemaV1(PutDestinationRequestSchema))
    .output(Schema.toStandardSchemaV1(PutDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
