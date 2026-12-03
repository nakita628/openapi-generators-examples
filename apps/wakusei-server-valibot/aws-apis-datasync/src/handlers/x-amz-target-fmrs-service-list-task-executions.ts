import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTaskExecutionsResponseSchema, TaskArnSchema } from '../components'

export const postXAmzTargetFmrsServiceListTaskExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.ListTaskExecutions',
    description: 'Returns a list of executed tasks.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TaskArn: v.optional(
        v.intersect([
          TaskArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListTaskExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
