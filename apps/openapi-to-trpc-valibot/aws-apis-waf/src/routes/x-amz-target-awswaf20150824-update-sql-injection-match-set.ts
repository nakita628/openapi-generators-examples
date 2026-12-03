import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSqlInjectionMatchSetRequestSchema,
  UpdateSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSet: t.procedure
    .input(UpdateSqlInjectionMatchSetRequestSchema)
    .output(UpdateSqlInjectionMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
