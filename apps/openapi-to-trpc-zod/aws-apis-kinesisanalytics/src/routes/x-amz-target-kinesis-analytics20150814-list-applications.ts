import { initTRPC, TRPCError } from '@trpc/server'
import { ListApplicationsRequestSchema, ListApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814ListApplicationsRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814ListApplications: t.procedure
    .input(ListApplicationsRequestSchema)
    .output(ListApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
