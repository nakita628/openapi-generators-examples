import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListMigrationTasksResultSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListMigrationTasksRouter = t.router({
  postXAmzTargetAWSMigrationHubListMigrationTasks: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ResourceName: v.intersect([
            ResourceNameSchema,
            v.pipe(v.any(), v.description('Filter migration tasks by discovered resource name.')),
          ]),
        }),
      ),
    )
    .output(ListMigrationTasksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
