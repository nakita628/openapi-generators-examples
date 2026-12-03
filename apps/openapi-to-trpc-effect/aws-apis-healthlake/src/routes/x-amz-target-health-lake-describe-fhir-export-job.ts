import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFHIRExportJobRequestSchema,
  DescribeFHIRExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeDescribeFHIRExportJobRouter = t.router({
  postXAmzTargetHealthLakeDescribeFHIRExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFHIRExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFHIRExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
