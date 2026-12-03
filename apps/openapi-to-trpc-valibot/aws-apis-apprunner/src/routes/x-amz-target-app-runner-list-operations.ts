import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppRunnerResourceArnSchema, ListOperationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListOperationsRouter = t.router({
  postXAmzTargetAppRunnerListOperations: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceArn: v.intersect([
          AppRunnerResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
            ),
          ),
        ]),
      }),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
