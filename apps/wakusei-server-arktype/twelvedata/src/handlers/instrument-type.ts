import { os } from '@orpc/server'
import { GetInstrumentType200ResponseSchema } from '../components'

export const getInstrumentType = os
  .route({
    method: 'GET',
    path: '/instrument_type',
    tags: ['reference_data'],
    summary: 'Instrument type',
    description:
      'The instrument type endpoint lists all available financial instrument types, such as stocks, ETFs, and cryptos. This information is essential for users to identify and categorize different financial instruments when accessing or analyzing market data.',
  })
  .output(GetInstrumentType200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
