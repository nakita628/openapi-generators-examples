import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSqlInjectionMatchSetRequestSchema,
  GetSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSet: t.procedure
    .input(GetSqlInjectionMatchSetRequestSchema)
    .output(GetSqlInjectionMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
