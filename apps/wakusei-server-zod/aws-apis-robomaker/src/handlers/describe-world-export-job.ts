import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeWorldExportJobResponseSchema } from '../components'

export const postDescribeWorldExportJob = os
  .route({
    method: 'POST',
    path: '/describeWorldExportJob',
    description: 'Describes a world export job.',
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
          description: 'The Amazon Resource Name (arn) of the world export job to describe.',
        }),
    }),
  )
  .output(DescribeWorldExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
