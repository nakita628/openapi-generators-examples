import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApplicationReferenceDataSourceRequestSchema,
  DeleteApplicationReferenceDataSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSource: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteApplicationReferenceDataSourceRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteApplicationReferenceDataSourceResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
