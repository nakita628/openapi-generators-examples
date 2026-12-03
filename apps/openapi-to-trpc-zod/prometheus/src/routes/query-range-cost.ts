import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QueryCostOutputBodySchema } from '../components'

const t = initTRPC.create()

export const queryRangeCostRouter = t.router({
  getQueryRangeCost: t.procedure
    .input(
      z.object({
        start: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
        end: z
          .xor([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z.number().meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
        step: z
          .xor([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z.float32().meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' }),
        query: z.string(),
        timeout: z
          .xor([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z.float32().meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        lookback_delta: z
          .xor([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z.float32().meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        stats: z.string().exactOptional(),
        cost: z.boolean().exactOptional(),
        max_series: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        max_samples_read: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        max_query_duration: z
          .xor([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z.float32().meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
      }),
    )
    .output(QueryCostOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryRangeCost: t.procedure.output(QueryCostOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
