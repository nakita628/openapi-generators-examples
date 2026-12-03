import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDeleteImportDataRequestSchema,
  BatchDeleteImportDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportData: t.procedure
    .input(BatchDeleteImportDataRequestSchema)
    .output(BatchDeleteImportDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
