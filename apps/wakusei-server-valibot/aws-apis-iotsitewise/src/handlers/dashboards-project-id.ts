import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDashboardsResponseSchema } from '../components'

export const getDashboardsProjectId = os
  .route({
    method: 'GET',
    path: '/dashboards#projectId',
    description: 'Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      projectId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListDashboardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
