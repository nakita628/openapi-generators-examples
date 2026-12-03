import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartFHIRExportJobRequestSchema, StartFHIRExportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeStartFHIRExportJobRouter = t.router({
  postXAmzTargetHealthLakeStartFHIRExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartFHIRExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartFHIRExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
