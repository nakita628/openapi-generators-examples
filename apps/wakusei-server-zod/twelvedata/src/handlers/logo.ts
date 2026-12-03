import { os } from '@orpc/server'
import * as z from 'zod'
import { GetLogo200ResponseSchema } from '../components'

export const getLogo = os
  .route({
    method: 'GET',
    path: '/logo',
    tags: ['fundamentals'],
    summary: 'Logo',
    description:
      'The logo endpoint provides the official logo image for a specified company, cryptocurrency, or forex pair. This endpoint is useful for integrating visual branding elements into financial applications, websites, or reports, ensuring that users can easily identify and associate the correct logo with the respective financial asset.',
  })
  .input(
    z.object({
      symbol: z.string(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(GetLogo200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
