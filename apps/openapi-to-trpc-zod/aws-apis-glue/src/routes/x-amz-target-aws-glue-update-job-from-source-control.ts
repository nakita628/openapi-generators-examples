import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateJobFromSourceControlRequestSchema,
  UpdateJobFromSourceControlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateJobFromSourceControlRouter = t.router({
  postXAmzTargetAWSGlueUpdateJobFromSourceControl: t.procedure
    .input(UpdateJobFromSourceControlRequestSchema)
    .output(UpdateJobFromSourceControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
