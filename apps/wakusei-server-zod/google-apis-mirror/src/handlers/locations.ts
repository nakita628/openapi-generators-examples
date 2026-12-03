import { os } from '@orpc/server'
import * as z from 'zod'

export const getLocations = os
  .route({
    method: 'GET',
    path: '/locations',
    tags: ['locations'],
    description: 'Retrieves a list of locations for the user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsId = os
  .route({
    method: 'GET',
    path: '/locations/{id}',
    tags: ['locations'],
    description: 'Gets a single location by ID.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
