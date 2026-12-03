import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutOutcomeRequestSchema, PutOutcomeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutOutcomeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutOutcome: t.procedure
    .input(Schema.toStandardSchemaV1(PutOutcomeRequestSchema))
    .output(Schema.toStandardSchemaV1(PutOutcomeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
