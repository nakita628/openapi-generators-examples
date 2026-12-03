import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CategoryStatsSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      z.object({
        limit: z.int().default(50).exactOptional(),
        category: z.string().exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          category: z
            .string()
            .meta({ description: 'A category used to group emails by broad topic.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesStats: t.procedure
    .input(
      z.object({
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        categories: z.string(),
        limit: z.int().max(500).default(500).exactOptional(),
        offset: z.int().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    )
    .output(z.array(CategoryStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesStatsSums: t.procedure
    .input(
      z.object({
        sort_by_metric: z.string().default('delivered').exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        limit: z.int().default(5).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
