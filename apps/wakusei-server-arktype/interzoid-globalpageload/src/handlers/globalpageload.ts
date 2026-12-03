import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGlobalpageload = os
  .route({
    method: 'GET',
    path: '/globalpageload',
    tags: ['Page Load Performance Time'],
    summary:
      'Gets page load (or an API call) performance from a specified global geography such as Paris, Tokyo, Virginia, Mumbai, Frankfurt, London, Seoul, California, Sao Paolo, and many more.',
    description: 'Gets page load performance from a specified geography\n',
    successDescription: 'Page load performance measurement response',
  })
  .input(type({ license: type('string'), origin: type('string'), url: type('string') }))
  .output(
    type({
      'Code?': 'string',
      'Contents?': 'string',
      'Credits?': 'string',
      'Origin?': 'string',
      'PageResponseStatus?': 'string',
      'Seconds?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
