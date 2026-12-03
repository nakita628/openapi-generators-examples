import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTaskDefinitionFamiliesResponseSchema,
  StringSchema,
  TaskDefinitionFamilyStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamiliesRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamilies: t.procedure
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
                    "The <code>familyPrefix</code> is a string that's used to filter the results of <code>ListTaskDefinitionFamilies</code>. If you specify a <code>familyPrefix</code>, only task definition family names that begin with the <code>familyPrefix</code> string are returned.",
                }),
            )
            .exactOptional(),
          status: z
            .intersection(
              TaskDefinitionFamilyStatusSchema,
              z
                .any()
                .meta({
                  description:
                    'The task definition family status to filter the <code>ListTaskDefinitionFamilies</code> results with. By default, both <code>ACTIVE</code> and <code>INACTIVE</code> task definition families are listed. If this parameter is set to <code>ACTIVE</code>, only task definition families that have an <code>ACTIVE</code> task definition revision are returned. If this parameter is set to <code>INACTIVE</code>, only task definition families that do not have any <code>ACTIVE</code> task definition revisions are returned. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(ListTaskDefinitionFamiliesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
