import { os } from '@orpc/server'
import * as z from 'zod'
import { ListProjectsResponseSchema } from '../components'

export const getProjectsPortalId = os
  .route({
    method: 'GET',
    path: '/projects#portalId',
    description: 'Retrieves a paginated list of projects for an IoT SiteWise Monitor portal.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      portalId: z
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
  .output(ListProjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
