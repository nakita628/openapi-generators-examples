import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMigrationTasksResultSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListMigrationTasksRouter = t.router({
  postXAmzTargetAWSMigrationHubListMigrationTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceName: z
          .intersection(
            ResourceNameSchema,
            z.any().meta({ description: 'Filter migration tasks by discovered resource name.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMigrationTasksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
