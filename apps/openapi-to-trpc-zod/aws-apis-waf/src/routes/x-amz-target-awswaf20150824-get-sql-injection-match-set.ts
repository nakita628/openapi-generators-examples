import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSqlInjectionMatchSetRequestSchema,
  GetSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetSqlInjectionMatchSet: t.procedure
    .input(GetSqlInjectionMatchSetRequestSchema)
    .output(GetSqlInjectionMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
