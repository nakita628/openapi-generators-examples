import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AdvancedStatsOpensSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClientsStats: t.procedure
    .input(
      z.object({
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z
            .string()
            .meta({ description: 'The date that the statistics were gathered.' })
            .exactOptional(),
          stats: z
            .array(
              z.object({
                metrics: AdvancedStatsOpensSchema.exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the specific segmentation.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
              }),
            )
            .meta({ description: 'The list of statistics.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsClientTypeStats: t.procedure
    .input(
      z.object({
        client_type: z.enum(['phone', 'tablet', 'webmail', 'desktop']),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z
            .string()
            .meta({ description: 'The date that the statistics were gathered.' })
            .exactOptional(),
          stats: z
            .array(
              z.object({
                metrics: AdvancedStatsOpensSchema.exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the specific segmentation.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of segmentation.' }).exactOptional(),
              }),
            )
            .meta({ description: 'The list of statistics.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
