import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ControlPlaneTagFilterSchema,
  SearchSecurityProfilesResponseSchema,
  SecurityProfileSearchConditionListSchema,
  StringConditionSchema,
} from '../components'

export const postSearchSecurityProfiles = os
  .route({
    method: 'POST',
    path: '/search-security-profiles',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches security profiles in an Amazon Connect instance, with optional filtering.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        ),
      ),
      SearchCriteria: v.optional(
        v.pipe(
          v.partial(
            v.object({
              OrConditions: v.intersect([
                SecurityProfileSearchConditionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditions which would be applied together with an OR condition.',
                  ),
                ),
              ]),
              AndConditions: v.intersect([
                SecurityProfileSearchConditionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of conditions which would be applied together with an AND condition.',
                  ),
                ),
              ]),
              StringCondition: StringConditionSchema,
            }),
          ),
          v.description(
            '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
          ),
        ),
      ),
      SearchFilter: v.optional(
        v.pipe(
          v.partial(v.object({ TagFilter: ControlPlaneTagFilterSchema })),
          v.description('Filters to be applied to search results.'),
        ),
      ),
    }),
  )
  .output(SearchSecurityProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
