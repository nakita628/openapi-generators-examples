import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSqlInjectionMatchSetRequestSchema,
  CreateSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSet: t.procedure
    .input(CreateSqlInjectionMatchSetRequestSchema)
    .output(CreateSqlInjectionMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
