import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DashboardNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteDashboardsRouter = t.router({
  getActionDeleteDashboards: t.procedure
    .input(
      z.object({
        DashboardNames: z.array(DashboardNameSchema),
        Action: z.literal('DeleteDashboards'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDashboards: t.procedure
    .input(z.object({ Action: z.literal('DeleteDashboards'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
