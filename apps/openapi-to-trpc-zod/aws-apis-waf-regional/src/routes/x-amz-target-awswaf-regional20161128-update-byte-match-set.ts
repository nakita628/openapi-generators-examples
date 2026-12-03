import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateByteMatchSetRequestSchema, UpdateByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateByteMatchSet: t.procedure
    .input(UpdateByteMatchSetRequestSchema)
    .output(UpdateByteMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
