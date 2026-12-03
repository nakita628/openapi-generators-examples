import { initTRPC, TRPCError } from '@trpc/server'
import { GetAppsListRequestSchema, GetAppsListResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetAppsListRouter = t.router({
  postXAmzTargetAWSFMS20180101GetAppsList: t.procedure
    .input(GetAppsListRequestSchema)
    .output(GetAppsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
