import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteJobResponseSchema } from '../components'

export const postDeleteJob = os
  .route({
    method: 'POST',
    path: '/DeleteJob',
    description: 'Deletes a single Job by ID.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobID: v.pipe(
        v.pipe(v.string(), v.regex(/^mgnjob-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
        v.description('Request to delete Job from service by Job ID.'),
      ),
    }),
  )
  .output(DeleteJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
