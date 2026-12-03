import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTaskExecutionsResponseSchema, TaskArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListTaskExecutionsRouter = t.router({
  postXAmzTargetFmrsServiceListTaskExecutions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          TaskArn: v.intersect([
            TaskArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListTaskExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
