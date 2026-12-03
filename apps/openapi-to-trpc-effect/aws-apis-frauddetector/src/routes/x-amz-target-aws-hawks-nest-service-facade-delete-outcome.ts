import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteOutcomeRequestSchema, DeleteOutcomeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteOutcomeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteOutcome: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteOutcomeRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteOutcomeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
