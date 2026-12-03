import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSqlInjectionMatchSetRequestSchema,
  UpdateSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSet: t.procedure
    .input(UpdateSqlInjectionMatchSetRequestSchema)
    .output(UpdateSqlInjectionMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
