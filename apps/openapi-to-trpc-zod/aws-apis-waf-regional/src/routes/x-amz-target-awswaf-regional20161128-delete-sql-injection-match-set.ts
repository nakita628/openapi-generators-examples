import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSqlInjectionMatchSetRequestSchema,
  DeleteSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSet: t.procedure
    .input(DeleteSqlInjectionMatchSetRequestSchema)
    .output(DeleteSqlInjectionMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
