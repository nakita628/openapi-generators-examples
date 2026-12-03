import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the project in which to create the dashboard.'),
      dashboardName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A friendly name for the dashboard.'),
      'dashboardDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A description for the dashboard.'),
      dashboardDefinition: type('string')
        .and(/.+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
        )
        .describe(
          'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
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
    type({
      dashboardId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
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
    type({
      dashboardId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      dashboardName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A new friendly name for the dashboard.'),
      'dashboardDescription?': type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('A new description for the dashboard.'),
      dashboardDefinition: type('string')
        .and(/.+/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
        )
        .describe(
          'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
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
    type({
      dashboardId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'clientToken?': type('string')
        .and(/\S{36,64}/)
        .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DeleteDashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
