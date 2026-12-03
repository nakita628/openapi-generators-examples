import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DashboardUserGetRequestSchema,
  DashboardUserGetResponseSchema,
  DashboardUserListRequestSchema,
  DashboardUserListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardUserRouter = t.router({
  postDashboardUserGet: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardUserGetRequestSchema))
    .output(Schema.toStandardSchemaV1(DashboardUserGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardUserList: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardUserListRequestSchema))
    .output(Schema.toStandardSchemaV1(DashboardUserListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
