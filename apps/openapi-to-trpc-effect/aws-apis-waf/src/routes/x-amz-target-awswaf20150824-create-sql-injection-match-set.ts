import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSqlInjectionMatchSetRequestSchema,
  CreateSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSqlInjectionMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSqlInjectionMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
