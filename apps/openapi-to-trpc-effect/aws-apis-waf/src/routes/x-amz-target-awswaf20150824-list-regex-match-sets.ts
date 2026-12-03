import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRegexMatchSetsRequestSchema, ListRegexMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListRegexMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListRegexMatchSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListRegexMatchSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRegexMatchSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
