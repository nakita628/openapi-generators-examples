import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginatedAuditLogsSchema } from '../components'

export const getAuditOrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/audit/organizations/{organizationId}',
    tags: ['audit'],
    summary: 'Get audit logs for organization',
    successDescription: 'Paginated list of organization audit logs',
  })
  .input(
    z.object({
      organizationId: z.string(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        )
        .default(100)
        .exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(PaginatedAuditLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
