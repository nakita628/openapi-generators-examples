import { initTRPC, TRPCError } from '@trpc/server'
import { GetByteMatchSetRequestSchema, GetByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetByteMatchSet: t.procedure
    .input(GetByteMatchSetRequestSchema)
    .output(GetByteMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
