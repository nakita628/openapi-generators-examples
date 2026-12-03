import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConsumptionHistoryGranularitySchema,
  ConsumptionHistoryPerAccountResponseSchema,
  ConsumptionHistoryPerProjectResponseSchema,
  PaginationResponseSchema,
} from '../components'

export const getConsumptionHistoryAccount = os
  .route({
    method: 'GET',
    path: '/consumption_history/account',
    tags: ['Consumption'],
    summary: 'Get account consumption metrics',
    description:
      'Retrieves consumption metrics for Scale and Business plan accounts. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\n',
    successDescription: 'Returned consumption metrics for the Neon account',
  })
  .input(
    z.object({
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
      granularity: ConsumptionHistoryGranularitySchema,
      org_id: z
        .string()
        .regex(/^[a-z0-9-]{1,60}$/)
        .exactOptional(),
      include_v1_metrics: z.stringbool().exactOptional(),
    }),
  )
  .output(ConsumptionHistoryPerAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConsumptionHistoryProjects = os
  .route({
    method: 'GET',
    path: '/consumption_history/projects',
    tags: ['Consumption'],
    summary: 'Get consumption metrics for each project',
    description:
      "Retrieves consumption metrics for Scale and Business plan projects. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\nIssuing a call to this API does not wake a project's compute endpoint.\n",
    successDescription: 'Returned project consumption metrics for the Neon account',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      project_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))
            .min(0)
            .max(100),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
      granularity: ConsumptionHistoryGranularitySchema,
      org_id: z
        .string()
        .regex(/^[a-z0-9-]{1,60}$/)
        .exactOptional(),
      include_v1_metrics: z.stringbool().exactOptional(),
    }),
  )
  .output(z.intersection(ConsumptionHistoryPerProjectResponseSchema, PaginationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
