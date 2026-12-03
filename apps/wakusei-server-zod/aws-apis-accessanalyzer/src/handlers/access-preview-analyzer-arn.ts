import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAccessPreviewsResponseSchema } from '../components'

export const getAccessPreviewAnalyzerArn = os
  .route({
    method: 'GET',
    path: '/access-preview#analyzerArn',
    description: 'Retrieves a list of access previews for the specified analyzer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ListAccessPreviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
