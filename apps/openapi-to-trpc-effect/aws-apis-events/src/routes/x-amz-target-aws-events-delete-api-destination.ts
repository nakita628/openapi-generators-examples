import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApiDestinationRequestSchema,
  DeleteApiDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteApiDestinationRouter = t.router({
  postXAmzTargetAWSEventsDeleteApiDestination: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApiDestinationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApiDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
