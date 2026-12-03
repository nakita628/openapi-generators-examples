import { initTRPC, TRPCError } from '@trpc/server'
import { StartImportTaskRequestSchema, StartImportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StartImportTaskRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StartImportTask: t.procedure
    .input(StartImportTaskRequestSchema)
    .output(StartImportTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
