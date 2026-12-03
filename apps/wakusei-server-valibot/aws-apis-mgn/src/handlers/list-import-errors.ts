import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListImportErrorsResponseSchema } from '../components'

export const postListImportErrors = os
  .route({
    method: 'POST',
    path: '/ListImportErrors',
    description: 'List import errors.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      importID: v.pipe(
        v.pipe(v.string(), v.regex(/^import-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
        v.description('List import errors request import id.'),
      ),
    }),
  )
  .output(ListImportErrorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
