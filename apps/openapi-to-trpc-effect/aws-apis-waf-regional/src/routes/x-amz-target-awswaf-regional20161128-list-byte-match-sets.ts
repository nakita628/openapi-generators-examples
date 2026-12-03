import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListByteMatchSetsRequestSchema, ListByteMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListByteMatchSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListByteMatchSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListByteMatchSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListByteMatchSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
