import { os } from '@orpc/server'
import * as z from 'zod'
import { DirectoryListSchema, RestDescriptionSchema } from '../components'

export const getApis = os
  .route({
    method: 'GET',
    path: '/apis',
    tags: ['apis'],
    description: 'Retrieve the list of APIs supported at this endpoint.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      name: z.string().exactOptional(),
      preferred: z.stringbool().exactOptional(),
    }),
  )
  .output(DirectoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiVersionRest = os
  .route({
    method: 'GET',
    path: '/apis/{api}/{version}/rest',
    tags: ['apis'],
    description: 'Retrieve the description of a particular version of an api.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      api: z.string(),
      version: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(RestDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
