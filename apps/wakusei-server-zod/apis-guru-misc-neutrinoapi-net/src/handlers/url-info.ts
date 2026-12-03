import { os } from '@orpc/server'
import * as z from 'zod'
import { URLInfoResponseSchema } from '../components'

export const getUrlInfo = os
  .route({
    method: 'GET',
    path: '/url-info',
    tags: ['WWW'],
    summary: 'URL Info',
    description: 'Parse, analyze and retrieve content from the supplied URL',
  })
  .input(
    z.object({
      url: z.string(),
      'fetch-content': z.stringbool().default(false).exactOptional(),
      'ignore-certificate-errors': z.stringbool().default(false).exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(60)
        .exactOptional(),
      retry: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(URLInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
