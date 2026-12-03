import { os } from '@orpc/server'
import * as z from 'zod'
import { GetOGResponseSchema } from '../components'

export const getOg = os
  .route({
    method: 'GET',
    path: '/og',
    tags: ['Messages'],
    summary: 'Get OG',
    description: 'Get an OpenGraph attachment for a link',
    successDescription: 'Get OG Attachment',
  })
  .input(
    z.object({
      url: z.string().meta({ description: 'URL to be scraped', writeOnly: true }).exactOptional(),
    }),
  )
  .output(GetOGResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
