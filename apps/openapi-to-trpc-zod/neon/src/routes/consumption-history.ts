import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConsumptionHistoryGranularitySchema,
  ConsumptionHistoryPerAccountResponseSchema,
  ConsumptionHistoryPerProjectResponseSchema,
  PaginationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const consumptionHistoryRouter = t.router({
  getConsumptionHistoryAccount: t.procedure
    .input(
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        include_v1_metrics: z.boolean().exactOptional(),
      }),
    )
    .output(ConsumptionHistoryPerAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumptionHistoryProjects: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(10).exactOptional(),
        project_ids: z
          .array(z.string().regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))
          .min(0)
          .max(100)
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        include_v1_metrics: z.boolean().exactOptional(),
      }),
    )
    .output(z.intersection(ConsumptionHistoryPerProjectResponseSchema, PaginationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
