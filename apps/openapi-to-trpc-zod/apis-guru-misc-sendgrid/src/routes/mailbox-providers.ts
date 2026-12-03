import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AdvancedStatsMailboxProviderSchema } from '../components'

const t = initTRPC.create()

export const mailboxProvidersRouter = t.router({
  getMailboxProvidersStats: t.procedure
    .input(
      z.object({
        mailbox_providers: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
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
                metrics: AdvancedStatsMailboxProviderSchema.exactOptional(),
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
