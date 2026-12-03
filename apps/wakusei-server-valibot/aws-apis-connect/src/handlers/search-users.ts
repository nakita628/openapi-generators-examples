import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          ),
        ),
      ),
      SearchFilter: v.optional(
        v.pipe(
          v.partial(v.object({ TagFilter: ControlPlaneTagFilterSchema })),
          v.description('Filters to be applied to search results.'),
        ),
      ),
      SearchCriteria: v.optional(
        v.pipe(
          v.partial(
            v.object({
              OrConditions: v.intersect([
                UserSearchConditionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditions which would be applied together with an <code>OR</code> condition.',
                  ),
                ),
              ]),
              AndConditions: v.intersect([
                UserSearchConditionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditions which would be applied together with an <code>AND</code> condition. ',
                  ),
                ),
              ]),
              StringCondition: v.intersect([
                StringConditionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A leaf node condition which can be used to specify a string condition.',
                  ),
                ),
              ]),
              HierarchyGroupCondition: v.intersect([
                HierarchyGroupConditionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A leaf node condition which can be used to specify a hierarchy group condition.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          ),
        ),
      ),
    }),
  )
  .output(SearchUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
