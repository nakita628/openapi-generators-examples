import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRestMethodFlickrTestEcho = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.test.echo',
    tags: ['Public'],
    description: 'Echos the input parameters back in the response',
  })
  .input(type({ api_key: type('string'), 'echo?': type('string') }))
  .output(type({ 'echo?': type({ '_content?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
