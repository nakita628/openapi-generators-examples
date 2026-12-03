import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateJobFromSourceControlRequestSchema,
  UpdateJobFromSourceControlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateJobFromSourceControlRouter = t.router({
  postXAmzTargetAWSGlueUpdateJobFromSourceControl: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateJobFromSourceControlRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateJobFromSourceControlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
