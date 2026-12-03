import { os } from '@orpc/server'
import * as z from 'zod'
import { SeriesOutputBodySchema } from '../components'

export const getSeries = os
  .route({
    method: 'GET',
    path: '/series',
    tags: ['series'],
    summary: 'Find series by label matchers',
    successDescription: 'Series returned matching the provided label matchers.',
  })
  .input(
    z.object({
      start: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
      end: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
      'match[]': z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(SeriesOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeries = os
  .route({
    method: 'POST',
    path: '/series',
    tags: ['series'],
    summary: 'Find series by label matchers',
    successDescription: 'Series returned matching the provided label matchers via POST.',
  })
  .output(SeriesOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
