import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateScheduledQueryRequestSchema,
  CreateScheduledQueryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101CreateScheduledQueryRouter = t.router({
  postXAmzTargetTimestream20181101CreateScheduledQuery: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScheduledQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateScheduledQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
