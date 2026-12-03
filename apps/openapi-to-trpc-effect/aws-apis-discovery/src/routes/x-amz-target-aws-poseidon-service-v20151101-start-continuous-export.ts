import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartContinuousExportRequestSchema,
  StartContinuousExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StartContinuousExportRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StartContinuousExport: t.procedure
    .input(Schema.toStandardSchemaV1(StartContinuousExportRequestSchema))
    .output(Schema.toStandardSchemaV1(StartContinuousExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
