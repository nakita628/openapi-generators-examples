import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814UpdateApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814UpdateApplication: t.procedure
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
