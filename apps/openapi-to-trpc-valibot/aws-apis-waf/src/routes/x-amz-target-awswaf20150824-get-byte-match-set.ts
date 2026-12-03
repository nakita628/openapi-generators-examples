import { initTRPC, TRPCError } from '@trpc/server'
import { GetByteMatchSetRequestSchema, GetByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetByteMatchSet: t.procedure
    .input(GetByteMatchSetRequestSchema)
    .output(GetByteMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
