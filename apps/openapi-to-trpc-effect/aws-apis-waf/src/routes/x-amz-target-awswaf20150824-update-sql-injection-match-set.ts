import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSqlInjectionMatchSetRequestSchema,
  UpdateSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSqlInjectionMatchSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSqlInjectionMatchSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
