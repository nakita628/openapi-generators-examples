import { os } from '@orpc/server'
import * as v from 'valibot'
import { CachePostRequestSchema } from '../components'

export const postCache = os
  .route({
    method: 'POST',
    path: '/cache',
    tags: ['Cache'],
    summary: 'Cache: Store Subdocument',
    description:
      'An endpoint for Presalytics Renderers to cache html subdocuments for subsequent retrieval by the browser.  Documents Are retrieved via token expire after 1 minute.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(CachePostRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCacheNonce = os
  .route({
    method: 'GET',
    path: '/cache/{nonce}',
    tags: ['Cache'],
    summary: 'Cache: Get Subdocument',
    description:
      'An endpoint for broswer retreive html documents that were cached durin the rendering process via a nonce (token)',
    successDescription: 'A cached html subdocument (typically loaded via iframe)',
  })
  .input(
    v.object({
      nonce: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
