import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      projectId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        v.description('The ID of the project in which to create the dashboard.'),
      ),
      dashboardName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('A friendly name for the dashboard.'),
      ),
      dashboardDescription: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description('A description for the dashboard.'),
        ),
      ),
      dashboardDefinition: v.pipe(
        v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(0), v.maxCodePoints(204800)),
        v.description(
          'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ),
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
    v.object({
      dashboardId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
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
    v.object({
      dashboardId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      dashboardName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('A new friendly name for the dashboard.'),
      ),
      dashboardDescription: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description('A new description for the dashboard.'),
        ),
      ),
      dashboardDefinition: v.pipe(
        v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(0), v.maxCodePoints(204800)),
        v.description(
          'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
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
    v.object({
      dashboardId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      clientToken: v.optional(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
      ),
    }),
  )
  .output(DeleteDashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
