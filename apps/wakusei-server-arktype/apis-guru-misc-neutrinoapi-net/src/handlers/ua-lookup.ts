import { os } from '@orpc/server'
import { type } from 'arktype'
import { UALookupResponseSchema } from '../components'

export const getUaLookup = os
  .route({
    method: 'GET',
    path: '/ua-lookup',
    tags: ['Data Tools'],
    summary: 'UA Lookup',
    description:
      'Parse, validate and get detailed user-agent information from a user agent string or from client hints',
  })
  .input(
    type({
      ua: type('string'),
      'ua-version?': type('string'),
      'ua-platform?': type('string'),
      'ua-platform-version?': type('string'),
      'ua-mobile?': type('string'),
      'device-model?': type('string'),
      'device-brand?': type('string'),
    }),
  )
  .output(UALookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
