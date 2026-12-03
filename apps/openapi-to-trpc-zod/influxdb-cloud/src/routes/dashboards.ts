import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ dashboardID: z.string(), include: z.literal('properties').exactOptional() }))
    .output(z.xor([DashboardSchema, DashboardWithViewPropertiesSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardID: t.procedure
    .input(z.object({ dashboardID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardID: t.procedure
    .input(
      z.object({
        dashboardID: z.string(),
        name: z
          .string()
          .meta({ description: 'optional, when provided will replace the name' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'optional, when provided will replace the description' })
          .exactOptional(),
        cells: CellWithViewPropertiesSchema.meta({
          description:
            'optional, when provided will replace all existing cells with the cells provided',
        }).exactOptional(),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardIDCells: t.procedure
    .input(z.object({ dashboardID: z.string(), body: CellsSchema }))
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDCells: t.procedure
    .input(
      z.object({
        dashboardID: z.string(),
        name: z.string().exactOptional(),
        x: z.int32().exactOptional(),
        y: z.int32().exactOptional(),
        w: z.int32().exactOptional(),
        h: z.int32().exactOptional(),
        usingView: z
          .string()
          .meta({ description: 'Makes a copy of the provided view.' })
          .exactOptional(),
      }),
    )
    .output(CellSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDCellsCellID: t.procedure
    .input(z.object({ dashboardID: z.string(), cellID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardIDCellsCellID: t.procedure
    .input(
      z.object({
        dashboardID: z.string(),
        cellID: z.string(),
        x: z.int32().exactOptional(),
        y: z.int32().exactOptional(),
        w: z.int32().exactOptional(),
        h: z.int32().exactOptional(),
      }),
    )
    .output(CellSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDCellsCellIDView: t.procedure
    .input(z.object({ dashboardID: z.string(), cellID: z.string() }))
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardIDCellsCellIDView: t.procedure
    .input(
      z.object({
        dashboardID: z.string(),
        cellID: z.string(),
        links: z
          .object({ self: z.string().exactOptional() })
          .meta({ readOnly: true })
          .exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        properties: ViewPropertiesSchema,
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDLabels: t.procedure
    .input(z.object({ dashboardID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDLabels: t.procedure
    .input(
      z.object({
        dashboardID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDLabelsLabelID: t.procedure
    .input(z.object({ dashboardID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDMembers: t.procedure
    .input(z.object({ dashboardID: z.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDMembers: t.procedure
    .input(
      z.object({
        dashboardID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDMembersUserID: t.procedure
    .input(z.object({ userID: z.string(), dashboardID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDOwners: t.procedure
    .input(z.object({ dashboardID: z.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDOwners: t.procedure
    .input(
      z.object({
        dashboardID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDOwnersUserID: t.procedure
    .input(z.object({ userID: z.string(), dashboardID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboards: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).exactOptional(),
        descending: z.boolean().default(false).exactOptional(),
        limit: z.int().min(-1).max(100).default(20).exactOptional(),
        owner: z.string().exactOptional(),
        sortBy: z.enum(['ID', 'CreatedAt', 'UpdatedAt']).exactOptional(),
        id: z.array(z.string()).exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
      }),
    )
    .output(DashboardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboards: t.procedure
    .input(CreateDashboardRequestSchema)
    .output(z.xor([DashboardSchema, DashboardWithViewPropertiesSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
