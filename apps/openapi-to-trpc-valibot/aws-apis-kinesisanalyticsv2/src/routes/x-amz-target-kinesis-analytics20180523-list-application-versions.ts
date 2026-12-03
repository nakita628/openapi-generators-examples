import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListApplicationVersionsRequestSchema,
  ListApplicationVersionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523ListApplicationVersionsRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523ListApplicationVersions: t.procedure
    .input(ListApplicationVersionsRequestSchema)
    .output(ListApplicationVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
