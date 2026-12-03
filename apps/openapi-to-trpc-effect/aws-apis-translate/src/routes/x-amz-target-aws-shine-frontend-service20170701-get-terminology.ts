import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTerminologyRequestSchema, GetTerminologyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701GetTerminologyRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701GetTerminology: t.procedure
    .input(Schema.toStandardSchemaV1(GetTerminologyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTerminologyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
