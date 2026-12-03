import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DashboardElementSchema,
  DashboardListResponseSchema,
  DashboardResponseSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardsRouter = t.router({
  getDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboards: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardElementSchema))
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DashboardResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          cssclass: Schema.optionalKey(Schema.String),
          href: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          param: Schema.optionalKey(Schema.String),
          shared: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          weight: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
