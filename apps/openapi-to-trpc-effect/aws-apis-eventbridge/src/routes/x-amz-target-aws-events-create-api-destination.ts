import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateApiDestinationRequestSchema,
  CreateApiDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreateApiDestinationRouter = t.router({
  postXAmzTargetAWSEventsCreateApiDestination: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApiDestinationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateApiDestinationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
