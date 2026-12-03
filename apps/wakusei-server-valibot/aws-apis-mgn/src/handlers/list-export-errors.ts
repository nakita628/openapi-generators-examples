import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListExportErrorsResponseSchema } from '../components'

export const postListExportErrors = os
  .route({
    method: 'POST',
    path: '/ListExportErrors',
    description: 'List export errors.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      exportID: v.pipe(
        v.pipe(v.string(), v.regex(/^export-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
        v.description('List export errors request export id.'),
      ),
    }),
  )
  .output(ListExportErrorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
