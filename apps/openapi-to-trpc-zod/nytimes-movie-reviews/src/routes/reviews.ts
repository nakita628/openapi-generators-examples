import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MovieSchema } from '../components'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviewsSearchJson: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        'critics-pick': z.enum(['Y', 'N']).exactOptional(),
        reviewer: z.string().exactOptional(),
        'publication-date': z.string().exactOptional(),
        'opening-date': z.string().exactOptional(),
        offset: z.int().default(20).exactOptional(),
        order: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(MovieSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsResourceTypeJson: t.procedure
    .input(
      z.object({
        'resource-type': z.enum(['all', 'picks']),
        offset: z.int().default(20).exactOptional(),
        order: z
          .enum(['by-title', 'by-publication-date', 'by-opening-date'])
          .default('by-publication-date')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(MovieSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
