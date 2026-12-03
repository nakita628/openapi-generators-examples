import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeModelCardExportJobRequestSchema,
  DescribeModelCardExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelCardExportJobRouter = t.router({
  postXAmzTargetSageMakerDescribeModelCardExportJob: t.procedure
    .input(DescribeModelCardExportJobRequestSchema)
    .output(DescribeModelCardExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
