import { os } from '@orpc/server'
import * as z from 'zod'
import { RestartSimulationJobResponseSchema } from '../components'

export const postRestartSimulationJob = os
  .route({
    method: 'POST',
    path: '/restartSimulationJob',
    description: 'Restarts a running simulation job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      job: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
    }),
  )
  .output(RestartSimulationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
