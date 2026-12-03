import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CellSchema,
  CellWithViewPropertiesSchema,
  CellsSchema,
  CreateDashboardRequestSchema,
  DashboardSchema,
  DashboardWithViewPropertiesSchema,
  DashboardsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ViewPropertiesSchema,
  ViewSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardsRouter = t.router({
  getDashboardsDashboardID: t.procedure
    .input(v.object({ dashboardID: v.string(), include: v.optional(v.literal('properties')) }))
    .output(v.union([DashboardSchema, DashboardWithViewPropertiesSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardID: t.procedure
    .input(v.object({ dashboardID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardID: t.procedure
    .input(
      v.object({
        dashboardID: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('optional, when provided will replace the name')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('optional, when provided will replace the description')),
        ),
        cells: v.optional(
          v.pipe(
            CellWithViewPropertiesSchema,
            v.description(
              'optional, when provided will replace all existing cells with the cells provided',
            ),
          ),
        ),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardIDCells: t.procedure
    .input(v.object({ dashboardID: v.string(), body: CellsSchema }))
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDCells: t.procedure
    .input(
      v.object({
        dashboardID: v.string(),
        name: v.optional(v.string()),
        x: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        y: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        w: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        h: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        usingView: v.optional(
          v.pipe(v.string(), v.description('Makes a copy of the provided view.')),
        ),
      }),
    )
    .output(CellSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDCellsCellID: t.procedure
    .input(v.object({ dashboardID: v.string(), cellID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardIDCellsCellID: t.procedure
    .input(
      v.object({
        dashboardID: v.string(),
        cellID: v.string(),
        x: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        y: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        w: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        h: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(CellSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDCellsCellIDView: t.procedure
    .input(v.object({ dashboardID: v.string(), cellID: v.string() }))
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardIDCellsCellIDView: t.procedure
    .input(
      v.object({
        dashboardID: v.string(),
        cellID: v.string(),
        links: v.optional(
          v.pipe(v.partial(v.object({ self: v.string() })), v.metadata({ readOnly: true })),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        name: v.string(),
        properties: ViewPropertiesSchema,
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDLabels: t.procedure
    .input(v.object({ dashboardID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDLabels: t.procedure
    .input(
      v.object({
        dashboardID: v.string(),
        labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDLabelsLabelID: t.procedure
    .input(v.object({ dashboardID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDMembers: t.procedure
    .input(v.object({ dashboardID: v.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDMembers: t.procedure
    .input(
      v.object({
        dashboardID: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
        ),
      }),
    )
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDMembersUserID: t.procedure
    .input(v.object({ userID: v.string(), dashboardID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDOwners: t.procedure
    .input(v.object({ dashboardID: v.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDOwners: t.procedure
    .input(
      v.object({
        dashboardID: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
        ),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDOwnersUserID: t.procedure
    .input(v.object({ userID: v.string(), dashboardID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboards: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        descending: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(100)), 20),
        owner: v.optional(v.string()),
        sortBy: v.optional(v.picklist(['ID', 'CreatedAt', 'UpdatedAt'])),
        id: v.optional(v.array(v.string())),
        orgID: v.optional(v.string()),
        org: v.optional(v.string()),
      }),
    )
    .output(DashboardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboards: t.procedure
    .input(CreateDashboardRequestSchema)
    .output(v.union([DashboardSchema, DashboardWithViewPropertiesSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
