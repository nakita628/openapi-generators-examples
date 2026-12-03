import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      timezone: z.string().exactOptional(),
      language: z.string().exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    }),
  )
  .output(PressReleasesListParameters200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
