import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopContinuousExportRequestSchema,
  StopContinuousExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StopContinuousExportRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StopContinuousExport: t.procedure
    .input(StopContinuousExportRequestSchema)
    .output(StopContinuousExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
