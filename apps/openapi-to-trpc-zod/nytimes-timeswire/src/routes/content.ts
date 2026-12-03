import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const contentRouter = t.router({
  getContentSourceSectionJson: t.procedure
    .input(
      z.object({
        source: z.enum(['all', 'nyt', 'iht']),
        section: z.string(),
        limit: z.int().default(20).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ArticleSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSourceSectionTimePeriodJson: t.procedure
    .input(
      z.object({
        source: z.enum(['all', 'nyt', 'iht']),
        section: z.string(),
        'time-period': z.int(),
        limit: z.int().default(20).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ArticleSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
