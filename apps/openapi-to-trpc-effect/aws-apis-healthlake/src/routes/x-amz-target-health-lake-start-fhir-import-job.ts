import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartFHIRImportJobRequestSchema, StartFHIRImportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeStartFHIRImportJobRouter = t.router({
  postXAmzTargetHealthLakeStartFHIRImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartFHIRImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartFHIRImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
