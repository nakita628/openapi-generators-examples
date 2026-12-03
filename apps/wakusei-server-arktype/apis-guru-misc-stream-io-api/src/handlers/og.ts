import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'url?': type('string').describe('URL to be scraped') }))
  .output(GetOGResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
