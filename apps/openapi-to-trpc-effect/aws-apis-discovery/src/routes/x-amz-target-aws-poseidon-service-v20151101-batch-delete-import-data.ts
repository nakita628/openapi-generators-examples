import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDeleteImportDataRequestSchema,
  BatchDeleteImportDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportData: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteImportDataRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteImportDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
