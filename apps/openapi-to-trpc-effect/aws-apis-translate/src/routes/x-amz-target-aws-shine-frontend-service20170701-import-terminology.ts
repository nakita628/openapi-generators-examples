import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportTerminologyRequestSchema, ImportTerminologyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ImportTerminologyRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ImportTerminology: t.procedure
    .input(Schema.toStandardSchemaV1(ImportTerminologyRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportTerminologyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
