import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationReferenceDataSourceRequestSchema,
  DeleteApplicationReferenceDataSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSource: t.procedure
      .input(DeleteApplicationReferenceDataSourceRequestSchema)
      .output(DeleteApplicationReferenceDataSourceResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
