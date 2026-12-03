import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSqlInjectionMatchSetRequestSchema,
  CreateSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSet: t.procedure
    .input(CreateSqlInjectionMatchSetRequestSchema)
    .output(CreateSqlInjectionMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
