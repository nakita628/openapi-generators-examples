import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateDashboardResponseSchema,
  DeleteDashboardResponseSchema,
  DescribeDashboardResponseSchema,
  TagValueSchema,
  UpdateDashboardResponseSchema,
} from '../components'

export const postDashboards = os
  .route({
    method: 'POST',
    path: '/dashboards',
    description: 'Creates a dashboard in an IoT SiteWise Monitor project.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardId = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardId}',
    description: 'Retrieves information about a dashboard.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      dashboardId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
    }),
  )
  .output(DescribeDashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDashboardsDashboardId = os
  .route({
    method: 'PUT',
    path: '/dashboards/{dashboardId}',
    description: 'Updates an IoT SiteWise Monitor dashboard.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboardsDashboardId = os
  .route({
    method: 'DELETE',
    path: '/dashboards/{dashboardId}',
    description: 'Deletes a dashboard from IoT SiteWise Monitor.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
