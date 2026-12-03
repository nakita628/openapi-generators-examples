import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ua: z.string(),
      'ua-version': z.string().exactOptional(),
      'ua-platform': z.string().exactOptional(),
      'ua-platform-version': z.string().exactOptional(),
      'ua-mobile': z.string().exactOptional(),
      'device-model': z.string().exactOptional(),
      'device-brand': z.string().exactOptional(),
    }),
  )
  .output(UALookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
