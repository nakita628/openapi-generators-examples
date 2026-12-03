import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListSqlInjectionMatchSetsRequestSchema,
  ListSqlInjectionMatchSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListSqlInjectionMatchSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListSqlInjectionMatchSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
