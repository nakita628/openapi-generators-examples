import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSourceControlFromJobRequestSchema,
  UpdateSourceControlFromJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateSourceControlFromJobRouter = t.router({
  postXAmzTargetAWSGlueUpdateSourceControlFromJob: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSourceControlFromJobRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSourceControlFromJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
