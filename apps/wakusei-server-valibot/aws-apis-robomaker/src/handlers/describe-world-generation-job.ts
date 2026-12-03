import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeWorldGenerationJobResponseSchema } from '../components'

export const postDescribeWorldGenerationJob = os
  .route({
    method: 'POST',
    path: '/describeWorldGenerationJob',
    description: 'Describes a world generation job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      job: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world generation job to describe.'),
      ),
    }),
  )
  .output(DescribeWorldGenerationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
