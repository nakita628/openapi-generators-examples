import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddApplicationReferenceDataSourceRequestSchema,
  AddApplicationReferenceDataSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSource: t.procedure
    .input(Schema.toStandardSchemaV1(AddApplicationReferenceDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(AddApplicationReferenceDataSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
