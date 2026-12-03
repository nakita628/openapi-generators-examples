import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetProfile200ResponseSchema } from '../components'

export const getProfile = os
  .route({
    method: 'GET',
    path: '/profile',
    tags: ['fundamentals'],
    summary: 'Profile',
    description:
      "The profile endpoint provides detailed company information, including the company's name, industry, sector, CEO, and headquarters location. This data is useful for obtaining a comprehensive overview of a company's business and financial standing.",
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
    }),
  )
  .output(GetProfile200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
