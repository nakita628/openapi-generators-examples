import { os } from '@orpc/server'
import * as z from 'zod'
import { ListUserHierarchyGroupsResponseSchema } from '../components'

export const getUserHierarchyGroupsSummaryInstanceId = os
  .route({
    method: 'GET',
    path: '/user-hierarchy-groups-summary/{InstanceId}',
    description:
      '<p>Provides summary information about the hierarchy groups for the specified Amazon Connect instance.</p> <p>For more information about agent hierarchies, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/agent-hierarchy.html">Set Up Agent Hierarchies</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListUserHierarchyGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
