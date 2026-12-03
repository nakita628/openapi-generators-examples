import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListSqlInjectionMatchSetsRequestSchema,
  ListSqlInjectionMatchSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListSqlInjectionMatchSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListSqlInjectionMatchSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListSqlInjectionMatchSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
