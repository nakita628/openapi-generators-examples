import { os } from '@orpc/server'
import * as v from 'valibot'
import { CancelWorldExportJobResponseSchema } from '../components'

export const postCancelWorldExportJob = os
  .route({
    method: 'POST',
    path: '/cancelWorldExportJob',
    description: 'Cancels the specified export job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      job: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world export job to cancel.'),
      ),
    }),
  )
  .output(CancelWorldExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
