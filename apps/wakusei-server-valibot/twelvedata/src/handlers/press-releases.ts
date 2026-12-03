import { os } from '@orpc/server'
import * as v from 'valibot'
import { PressReleasesListParameters200ResponseSchema } from '../components'

export const getPressReleases = os
  .route({
    method: 'GET',
    path: '/press_releases',
    tags: ['fundamentals'],
    summary: 'Press releases',
    description:
      'The press releases endpoint offers structured, real-time access to official company press releases and corporate announcements from public entities across global markets.',
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      timezone: v.optional(v.string()),
      language: v.optional(v.string()),
      outputsize: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '2',
        ),
      ),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
    }),
  )
  .output(PressReleasesListParameters200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
