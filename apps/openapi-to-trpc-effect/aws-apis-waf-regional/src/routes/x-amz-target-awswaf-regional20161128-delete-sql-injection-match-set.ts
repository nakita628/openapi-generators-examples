import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSqlInjectionMatchSetRequestSchema,
  DeleteSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSqlInjectionMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSqlInjectionMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
