import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSqlInjectionMatchSetRequestSchema,
  GetSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetSqlInjectionMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSqlInjectionMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
