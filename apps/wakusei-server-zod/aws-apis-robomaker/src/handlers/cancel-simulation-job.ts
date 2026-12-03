import { os } from '@orpc/server'
import * as z from 'zod'
import { CancelSimulationJobResponseSchema } from '../components'

export const postCancelSimulationJob = os
  .route({
    method: 'POST',
    path: '/cancelSimulationJob',
    description: 'Cancels the specified simulation job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      job: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The simulation job ARN to cancel.' }),
    }),
  )
  .output(CancelSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
