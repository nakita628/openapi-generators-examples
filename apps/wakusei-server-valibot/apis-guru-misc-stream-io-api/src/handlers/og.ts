import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      url: v.optional(
        v.pipe(v.string(), v.description('URL to be scraped'), v.metadata({ writeOnly: true })),
      ),
    }),
  )
  .output(GetOGResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
