import { os } from '@orpc/server'
import { FetchrequestSchema } from '../components'

export const postFetch = os
  .route({
    method: 'POST',
    path: '/fetch',
    tags: ['fetch'],
    summary: 'Download web page content',
    description: 'Use fetch endpoint to download web pages.',
    successDescription: 'Returns utf8 encoded web page content.',
  })
  .input(FetchrequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
