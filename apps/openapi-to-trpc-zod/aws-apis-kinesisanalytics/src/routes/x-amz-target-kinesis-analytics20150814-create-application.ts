import { initTRPC, TRPCError } from '@trpc/server'
import { CreateApplicationRequestSchema, CreateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814CreateApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814CreateApplication: t.procedure
    .input(CreateApplicationRequestSchema)
    .output(CreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
