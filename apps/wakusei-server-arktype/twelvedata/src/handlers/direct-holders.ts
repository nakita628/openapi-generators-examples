import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetDirectHolders200ResponseSchema } from '../components'

export const getDirectHolders = os
  .route({
    method: 'GET',
    path: '/direct_holders',
    tags: ['regulatory'],
    summary: 'Direct holders',
    description:
      "The direct holders endpoint provides detailed information about the number of shares directly held by individuals or entities as recorded in a company's official share registry. This data is essential for understanding the distribution of stock ownership within a company, helping users identify major shareholders and assess shareholder concentration.",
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
  .output(GetDirectHolders200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
