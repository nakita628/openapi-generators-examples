import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      symbol: type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
    }),
  )
  .output(GetLogo200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
