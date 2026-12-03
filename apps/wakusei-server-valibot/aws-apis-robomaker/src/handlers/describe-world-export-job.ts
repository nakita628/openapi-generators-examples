import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeWorldExportJobResponseSchema } from '../components'

export const postDescribeWorldExportJob = os
  .route({
    method: 'POST',
    path: '/describeWorldExportJob',
    description: 'Describes a world export job.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      job: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world export job to describe.'),
      ),
    }),
  )
  .output(DescribeWorldExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
