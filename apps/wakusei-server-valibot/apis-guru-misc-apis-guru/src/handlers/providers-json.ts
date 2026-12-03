import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProvidersJson = os
  .route({
    method: 'GET',
    path: '/providers.json',
    tags: ['APIs'],
    summary: 'List all providers',
    description: 'List all the providers in the directory\n',
  })
  .output(
    v.partial(
      v.object({ data: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
