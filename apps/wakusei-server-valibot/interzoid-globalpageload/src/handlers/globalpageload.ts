import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ license: v.string(), origin: v.string(), url: v.string() }))
  .output(
    v.partial(
      v.object({
        Code: v.string(),
        Contents: v.string(),
        Credits: v.string(),
        Origin: v.string(),
        PageResponseStatus: v.string(),
        Seconds: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
