import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApplicationReferenceDataSourceRequestSchema,
  DeleteApplicationReferenceDataSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSource: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteApplicationReferenceDataSourceRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteApplicationReferenceDataSourceResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
