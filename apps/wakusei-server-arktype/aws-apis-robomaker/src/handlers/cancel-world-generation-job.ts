import { os } from '@orpc/server'
import { type } from 'arktype'
import { CancelWorldGenerationJobResponseSchema } from '../components'

export const postCancelWorldGenerationJob = os
  .route({
    method: 'POST',
    path: '/cancelWorldGenerationJob',
    description: 'Cancels the specified world generator job.',
    successDescription: 'Success',
  })
  .input(
    type({
      job: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world generator job to cancel.'),
    }),
  )
  .output(CancelWorldGenerationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
