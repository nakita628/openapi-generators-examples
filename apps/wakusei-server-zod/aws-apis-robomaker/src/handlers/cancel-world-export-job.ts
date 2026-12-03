import { os } from '@orpc/server'
import * as z from 'zod'
import { CancelWorldExportJobResponseSchema } from '../components'

export const postCancelWorldExportJob = os
  .route({
    method: 'POST',
    path: '/cancelWorldExportJob',
    description: 'Cancels the specified export job.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      job: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (arn) of the world export job to cancel.' }),
    }),
  )
  .output(CancelWorldExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
