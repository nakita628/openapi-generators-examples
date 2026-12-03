import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSqlInjectionMatchSetRequestSchema,
  DeleteSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSqlInjectionMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSqlInjectionMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
