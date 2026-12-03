import { os } from '@orpc/server'
import * as z from 'zod'

export const getQueryExtension = os
  .route({
    method: 'GET',
    path: '/query.{extension}',
    tags: ['Query'],
    summary: 'Search results',
    successDescription: 'Search results',
  })
  .input(
    z.object({
      extension: z.enum(['atom', 'rss', 'html', 'json']),
      q: z.string(),
      start: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      subdomains: z.string().exactOptional(),
      inUrlPrefixes: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
