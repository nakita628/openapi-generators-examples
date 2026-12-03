import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateApiDestinationRequestSchema,
  UpdateApiDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsUpdateApiDestinationRouter = t.router({
  postXAmzTargetAWSEventsUpdateApiDestination: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApiDestinationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateApiDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
