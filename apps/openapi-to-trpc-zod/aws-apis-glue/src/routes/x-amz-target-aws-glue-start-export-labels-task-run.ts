import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartExportLabelsTaskRunRequestSchema,
  StartExportLabelsTaskRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartExportLabelsTaskRunRouter = t.router({
  postXAmzTargetAWSGlueStartExportLabelsTaskRun: t.procedure
    .input(StartExportLabelsTaskRunRequestSchema)
    .output(StartExportLabelsTaskRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
