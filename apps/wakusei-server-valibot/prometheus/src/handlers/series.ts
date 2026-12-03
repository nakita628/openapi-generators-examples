import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      start: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('RFC3339 timestamp.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Unix timestamp in seconds.'),
            ),
          ]),
          v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('RFC3339 timestamp.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Unix timestamp in seconds.'),
            ),
          ]),
          v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        ),
      ),
      'match[]': v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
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
