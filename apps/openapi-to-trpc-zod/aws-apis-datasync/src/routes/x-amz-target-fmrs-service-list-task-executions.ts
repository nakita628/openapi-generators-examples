import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTaskExecutionsResponseSchema, TaskArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListTaskExecutionsRouter = t.router({
  postXAmzTargetFmrsServiceListTaskExecutions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
