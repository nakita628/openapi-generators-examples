import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'timezone?': type('string'),
      'language?': type('string'),
      'outputsize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PressReleasesListParameters200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
