import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      'SearchFilter?': type({ 'TagFilter?': ControlPlaneTagFilterSchema }).describe(
        'Filters to be applied to search results.',
      ),
      'SearchCriteria?': type({
        'OrConditions?': type(UserSearchConditionListSchema).and(
          type('unknown').describe(
            'A list of conditions which would be applied together with an <code>OR</code> condition.',
          ),
        ),
        'AndConditions?': type(UserSearchConditionListSchema).and(
          type('unknown').describe(
            'A list of conditions which would be applied together with an <code>AND</code> condition. ',
          ),
        ),
        'StringCondition?': type(StringConditionSchema).and(
          type('unknown').describe(
            'A leaf node condition which can be used to specify a string condition.',
          ),
        ),
        'HierarchyGroupCondition?': type(HierarchyGroupConditionSchema).and(
          type('unknown').describe(
            'A leaf node condition which can be used to specify a hierarchy group condition.',
          ),
        ),
      }).describe(
        '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
      ),
    }),
  )
  .output(SearchUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
