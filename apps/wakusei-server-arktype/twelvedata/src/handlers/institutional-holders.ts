import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetInstitutionalHolders200ResponseSchema } from '../components'

export const getInstitutionalHolders = os
  .route({
    method: 'GET',
    path: '/institutional_holders',
    tags: ['regulatory'],
    summary: 'Institutional holders',
    description:
      "The institutional holders endpoint provides detailed information on the percentage and amount of a company's stock owned by institutional investors, such as pension funds, insurance companies, and investment firms. This data is essential for understanding the influence and involvement of large entities in a company's ownership structure.",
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
  .output(GetInstitutionalHolders200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
