import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFHIRImportJobRequestSchema,
  DescribeFHIRImportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeDescribeFHIRImportJobRouter = t.router({
  postXAmzTargetHealthLakeDescribeFHIRImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFHIRImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFHIRImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
