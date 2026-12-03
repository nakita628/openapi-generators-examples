import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ControlPlaneTagFilterSchema,
  RoutingProfileSearchConditionListSchema,
  SearchRoutingProfilesResponseSchema,
  StringConditionSchema,
} from '../components'

const t = initTRPC.create()

export const searchRoutingProfilesRouter = t.router({
  postSearchRoutingProfiles: t.procedure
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
                  RoutingProfileSearchConditionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of conditions which would be applied together with an OR condition.',
                    ),
                  ),
                ]),
                AndConditions: v.intersect([
                  RoutingProfileSearchConditionListSchema,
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
              '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
            ),
          ),
        ),
      }),
    )
    .output(SearchRoutingProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
