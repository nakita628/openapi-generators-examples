import { os } from '@orpc/server'
import * as z from 'zod'

export const getRestMethodFlickrTestEcho = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.test.echo',
    tags: ['Public'],
    description: 'Echos the input parameters back in the response',
  })
  .input(z.object({ api_key: z.string(), echo: z.string().exactOptional() }))
  .output(z.object({ echo: z.object({ _content: z.string().exactOptional() }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
