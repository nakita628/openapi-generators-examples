import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeWorldGenerationJobResponseSchema } from '../components'

export const postDescribeWorldGenerationJob = os
  .route({
    method: 'POST',
    path: '/describeWorldGenerationJob',
    description: 'Describes a world generation job.',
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
          description: 'The Amazon Resource Name (arn) of the world generation job to describe.',
        }),
    }),
  )
  .output(DescribeWorldGenerationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
