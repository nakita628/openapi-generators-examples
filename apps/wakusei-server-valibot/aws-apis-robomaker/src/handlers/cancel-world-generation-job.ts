import { os } from '@orpc/server'
import * as v from 'valibot'
import { CancelWorldGenerationJobResponseSchema } from '../components'

export const postCancelWorldGenerationJob = os
  .route({
    method: 'POST',
    path: '/cancelWorldGenerationJob',
    description: 'Cancels the specified world generator job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      job: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world generator job to cancel.'),
      ),
    }),
  )
  .output(CancelWorldGenerationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
