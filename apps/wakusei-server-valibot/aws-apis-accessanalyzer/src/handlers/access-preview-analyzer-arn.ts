import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAccessPreviewsResponseSchema } from '../components'

export const getAccessPreviewAnalyzerArn = os
  .route({
    method: 'GET',
    path: '/access-preview#analyzerArn',
    description: 'Retrieves a list of access previews for the specified analyzer.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      analyzerArn: v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ListAccessPreviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
