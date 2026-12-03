import { os } from '@orpc/server'
import * as z from 'zod'
import { CancelWorldGenerationJobResponseSchema } from '../components'

export const postCancelWorldGenerationJob = os
  .route({
    method: 'POST',
    path: '/cancelWorldGenerationJob',
    description: 'Cancels the specified world generator job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      job: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({
          description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
        }),
    }),
  )
  .output(CancelWorldGenerationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
