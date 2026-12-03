import { os } from '@orpc/server'
import { type } from 'arktype'
import { CancelWorldExportJobResponseSchema } from '../components'

export const postCancelWorldExportJob = os
  .route({
    method: 'POST',
    path: '/cancelWorldExportJob',
    description: 'Cancels the specified export job.',
    successDescription: 'Success',
  })
  .input(
    type({
      job: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world export job to cancel.'),
    }),
  )
  .output(CancelWorldExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
