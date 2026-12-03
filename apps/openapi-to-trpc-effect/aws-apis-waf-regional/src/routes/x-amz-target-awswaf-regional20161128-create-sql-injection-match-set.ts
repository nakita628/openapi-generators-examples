import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSqlInjectionMatchSetRequestSchema,
  CreateSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSqlInjectionMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSqlInjectionMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
