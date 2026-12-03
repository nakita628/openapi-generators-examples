import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListExportErrorsResponseSchema } from '../components'

export const postListExportErrors = os
  .route({
    method: 'POST',
    path: '/ListExportErrors',
    description: 'List export errors.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      exportID: type('string')
        .and(/^export-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('List export errors request export id.'),
    }),
  )
  .output(ListExportErrorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
