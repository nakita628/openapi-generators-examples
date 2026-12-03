import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DashboardNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteDashboardsRouter = t.router({
  getActionDeleteDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DashboardNames: Schema.Array(DashboardNameSchema),
          Action: Schema.Literal('DeleteDashboards'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDashboards'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
