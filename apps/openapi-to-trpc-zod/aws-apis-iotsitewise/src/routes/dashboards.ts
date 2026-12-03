import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDashboardResponseSchema,
  DeleteDashboardResponseSchema,
  DescribeDashboardResponseSchema,
  TagValueSchema,
  UpdateDashboardResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardsRouter = t.router({
  postDashboards: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({ description: 'The ID of the project in which to create the dashboard.' }),
        dashboardName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A friendly name for the dashboard.' }),
        dashboardDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the dashboard.' })
          .exactOptional(),
        dashboardDefinition: z
          .string()
          .regex(/.+/)
          .min(0)
          .max(204800)
          .meta({
            description:
              'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardId: t.procedure
    .input(
      z.object({
        dashboardId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeDashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardId: t.procedure
    .input(
      z.object({
        dashboardId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        dashboardName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A new friendly name for the dashboard.' }),
        dashboardDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A new description for the dashboard.' })
          .exactOptional(),
        dashboardDefinition: z
          .string()
          .regex(/.+/)
          .min(0)
          .max(204800)
          .meta({
            description:
              'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardId: t.procedure
    .input(
      z.object({
        dashboardId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
