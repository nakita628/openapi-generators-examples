import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListImportErrorsResponseSchema } from '../components'

export const postListImportErrors = os
  .route({
    method: 'POST',
    path: '/ListImportErrors',
    description: 'List import errors.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      importID: type('string')
        .and(/^import-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('List import errors request import id.'),
    }),
  )
  .output(ListImportErrorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
