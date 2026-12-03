import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopContinuousExportRequestSchema,
  StopContinuousExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StopContinuousExportRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StopContinuousExport: t.procedure
    .input(Schema.toStandardSchemaV1(StopContinuousExportRequestSchema))
    .output(Schema.toStandardSchemaV1(StopContinuousExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
