import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ControlPlaneTagFilterSchema,
  HierarchyGroupConditionSchema,
  SearchUsersResponseSchema,
  StringConditionSchema,
  UserSearchConditionListSchema,
} from '../components'

export const postSearchUsers = os
  .route({
    method: 'POST',
    path: '/search-users',
    description:
      '<p>Searches users in an Amazon Connect instance, with optional filtering.</p> <note> <p> <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceId: z
        .string()
        .min(1)
        .max(100)
        .meta({
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        })
        .exactOptional(),
      SearchFilter: z
        .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
        .meta({ description: 'Filters to be applied to search results.' })
        .exactOptional(),
      SearchCriteria: z
        .object({
          OrConditions: z
            .intersection(
              UserSearchConditionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditions which would be applied together with an <code>OR</code> condition.',
                }),
            )
            .exactOptional(),
          AndConditions: z
            .intersection(
              UserSearchConditionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditions which would be applied together with an <code>AND</code> condition. ',
                }),
            )
            .exactOptional(),
          StringCondition: z
            .intersection(
              StringConditionSchema,
              z
                .any()
                .meta({
                  description:
                    'A leaf node condition which can be used to specify a string condition.',
                }),
            )
            .exactOptional(),
          HierarchyGroupCondition: z
            .intersection(
              HierarchyGroupConditionSchema,
              z
                .any()
                .meta({
                  description:
                    'A leaf node condition which can be used to specify a hierarchy group condition.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
        })
        .exactOptional(),
    }),
  )
  .output(SearchUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
