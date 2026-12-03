import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRestMethodFlickrTestEcho = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.test.echo',
    tags: ['Public'],
    description: 'Echos the input parameters back in the response',
  })
  .input(v.object({ api_key: v.string(), echo: v.optional(v.string()) }))
  .output(v.partial(v.object({ echo: v.partial(v.object({ _content: v.string() })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
