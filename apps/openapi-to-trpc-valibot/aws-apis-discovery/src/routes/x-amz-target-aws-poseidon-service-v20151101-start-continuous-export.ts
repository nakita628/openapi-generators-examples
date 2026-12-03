import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartContinuousExportRequestSchema,
  StartContinuousExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StartContinuousExportRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StartContinuousExport: t.procedure
    .input(StartContinuousExportRequestSchema)
    .output(StartContinuousExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
