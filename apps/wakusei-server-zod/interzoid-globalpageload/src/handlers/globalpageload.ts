import { os } from '@orpc/server'
import * as z from 'zod'

export const getGlobalpageload = os
  .route({
    method: 'GET',
    path: '/globalpageload',
    tags: ['Page Load Performance Time'],
    summary:
      'Gets page load (or an API call) performance from a specified global geography such as Paris, Tokyo, Virginia, Mumbai, Frankfurt, London, Seoul, California, Sao Paolo, and many more.',
    description: 'Gets page load performance from a specified geography\n',
    successDescription: 'Page load performance measurement response',
  })
  .input(z.object({ license: z.string(), origin: z.string(), url: z.string() }))
  .output(
    z.object({
      Code: z.string().exactOptional(),
      Contents: z.string().exactOptional(),
      Credits: z.string().exactOptional(),
      Origin: z.string().exactOptional(),
      PageResponseStatus: z.string().exactOptional(),
      Seconds: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
