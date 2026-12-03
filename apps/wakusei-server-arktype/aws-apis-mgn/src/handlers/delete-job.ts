import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      jobID: type('string')
        .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('Request to delete Job from service by Job ID.'),
    }),
  )
  .output(DeleteJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
