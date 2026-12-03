import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTaskExecutionsResponseSchema, TaskArnSchema } from '../components'

export const postXAmzTargetFmrsServiceListTaskExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.ListTaskExecutions',
    description: 'Returns a list of executed tasks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      TaskArn: z
        .intersection(
          TaskArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTaskExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
