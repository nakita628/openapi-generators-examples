import { initTRPC, TRPCError } from '@trpc/server'
import { ListApplicationsRequestSchema, ListApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523ListApplicationsRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523ListApplications: t.procedure
    .input(ListApplicationsRequestSchema)
    .output(ListApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
