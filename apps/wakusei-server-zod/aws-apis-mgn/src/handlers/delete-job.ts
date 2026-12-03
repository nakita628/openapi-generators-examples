import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jobID: z
        .string()
        .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .length(24)
        .meta({ description: 'Request to delete Job from service by Job ID.' }),
    }),
  )
  .output(DeleteJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
