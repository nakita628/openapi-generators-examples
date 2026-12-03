import { initTRPC, TRPCError } from '@trpc/server'
import { CreateIPSetRequestSchema, CreateIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateIPSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateIPSet: t.procedure
    .input(CreateIPSetRequestSchema)
    .output(CreateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
