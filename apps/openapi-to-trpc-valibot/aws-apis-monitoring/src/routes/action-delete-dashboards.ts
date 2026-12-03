import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DashboardNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteDashboardsRouter = t.router({
  getActionDeleteDashboards: t.procedure
    .input(
      v.object({
        DashboardNames: v.array(DashboardNameSchema),
        Action: v.literal('DeleteDashboards'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDashboards: t.procedure
    .input(v.object({ Action: v.literal('DeleteDashboards'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
