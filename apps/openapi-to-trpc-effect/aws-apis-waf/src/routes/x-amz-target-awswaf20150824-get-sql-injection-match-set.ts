import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSqlInjectionMatchSetRequestSchema,
  GetSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetSqlInjectionMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetSqlInjectionMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSqlInjectionMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
