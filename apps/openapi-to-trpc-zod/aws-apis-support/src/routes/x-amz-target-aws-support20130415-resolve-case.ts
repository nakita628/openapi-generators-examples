import { initTRPC, TRPCError } from '@trpc/server'
import { ResolveCaseRequestSchema, ResolveCaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415ResolveCaseRouter = t.router({
  postXAmzTargetAWSSupport20130415ResolveCase: t.procedure
    .input(ResolveCaseRequestSchema)
    .output(ResolveCaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
