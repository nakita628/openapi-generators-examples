import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeModelCardExportJobRequestSchema,
  DescribeModelCardExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelCardExportJobRouter = t.router({
  postXAmzTargetSageMakerDescribeModelCardExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelCardExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelCardExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
