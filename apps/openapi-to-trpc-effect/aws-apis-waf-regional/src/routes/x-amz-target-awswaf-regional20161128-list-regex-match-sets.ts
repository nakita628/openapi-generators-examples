import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRegexMatchSetsRequestSchema, ListRegexMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListRegexMatchSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListRegexMatchSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListRegexMatchSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRegexMatchSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
