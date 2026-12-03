import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTaskDefinitionsResponseSchema,
  SortOrderSchema,
  StringSchema,
  TaskDefinitionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionsRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        familyPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The full family name to filter the <code>ListTaskDefinitions</code> results with. Specifying a <code>familyPrefix</code> limits the listed task definitions to task definition revisions that belong to that family.',
              }),
          )
          .exactOptional(),
        status: z
          .intersection(
            TaskDefinitionStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The task definition status to filter the <code>ListTaskDefinitions</code> results with. By default, only <code>ACTIVE</code> task definitions are listed. By setting this parameter to <code>INACTIVE</code>, you can view task definitions that are <code>INACTIVE</code> as long as an active task or service still references them. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
              }),
          )
          .exactOptional(),
        sort: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The order to sort the results in. Valid values are <code>ASC</code> and <code>DESC</code>. By default, (<code>ASC</code>) task definitions are listed lexicographically by family name and in ascending numerical order by revision so that the newest task definitions in a family are listed last. Setting this parameter to <code>DESC</code> reverses the sort order on family name and revision. This is so that the newest task definitions in a family are listed first.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTaskDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
