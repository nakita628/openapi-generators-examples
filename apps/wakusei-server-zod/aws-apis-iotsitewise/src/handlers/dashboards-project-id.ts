import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDashboardsResponseSchema } from '../components'

export const getDashboardsProjectId = os
  .route({
    method: 'GET',
    path: '/dashboards#projectId',
    description: 'Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      projectId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      nextToken: z
        .string()
        .regex(/[A-Za-z0-9+\/=]+/)
        .min(1)
        .max(4096)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListDashboardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
