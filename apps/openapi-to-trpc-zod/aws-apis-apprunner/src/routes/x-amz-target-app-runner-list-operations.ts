import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppRunnerResourceArnSchema, ListOperationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListOperationsRouter = t.router({
  postXAmzTargetAppRunnerListOperations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceArn: z.intersection(
          AppRunnerResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
            }),
        ),
      }),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
