import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetareacodefromnumber = os
  .route({
    method: 'GET',
    path: '/getareacodefromnumber',
    tags: ['Area Code Information'],
    summary: 'Gets area code information from a telephone number',
    description:
      'The area code will be parsed out of a telephone number and used to retrieve information about the area code.',
    successDescription: 'Telephone number area code information',
  })
  .input(type({ license: type('string'), number: type('string') }))
  .output(
    type({
      'Abbreviation?': 'string',
      'AreaCode?': 'string',
      'Code?': 'string',
      'Credits?': 'string',
      'Locale?': 'string',
      'PrimaryCity?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
