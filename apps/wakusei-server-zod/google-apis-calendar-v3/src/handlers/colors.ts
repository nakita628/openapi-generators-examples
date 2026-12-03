import { os } from '@orpc/server'
import * as z from 'zod'
import { ColorsSchema } from '../components'

export const getColors = os
  .route({
    method: 'GET',
    path: '/colors',
    tags: ['colors'],
    description: 'Returns the color definitions for calendars and events.',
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
    }),
  )
  .output(ColorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
