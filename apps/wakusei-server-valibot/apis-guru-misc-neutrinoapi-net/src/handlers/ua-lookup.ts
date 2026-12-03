import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ua: v.string(),
      'ua-version': v.optional(v.string()),
      'ua-platform': v.optional(v.string()),
      'ua-platform-version': v.optional(v.string()),
      'ua-mobile': v.optional(v.string()),
      'device-model': v.optional(v.string()),
      'device-brand': v.optional(v.string()),
    }),
  )
  .output(UALookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
