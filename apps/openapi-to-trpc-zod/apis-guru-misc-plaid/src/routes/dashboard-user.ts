import { initTRPC, TRPCError } from '@trpc/server'
import {
  DashboardUserGetRequestSchema,
  DashboardUserGetResponseSchema,
  DashboardUserListRequestSchema,
  DashboardUserListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardUserRouter = t.router({
  postDashboardUserGet: t.procedure
    .input(DashboardUserGetRequestSchema)
    .output(DashboardUserGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardUserList: t.procedure
    .input(DashboardUserListRequestSchema)
    .output(DashboardUserListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
