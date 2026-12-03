import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ControlPlaneTagFilterSchema,
  RoutingProfileSearchConditionListSchema,
  SearchRoutingProfilesResponseSchema,
  StringConditionSchema,
} from '../components'

export const postSearchRoutingProfiles = os
  .route({
    method: 'POST',
    path: '/search-routing-profiles',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches routing profiles in an Amazon Connect instance, with optional filtering.</p>',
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
        }),
      SearchFilter: z
        .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
        .meta({ description: 'Filters to be applied to search results.' })
        .exactOptional(),
      SearchCriteria: z
        .object({
          OrConditions: z
            .intersection(
              RoutingProfileSearchConditionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditions which would be applied together with an OR condition.',
                }),
            )
            .exactOptional(),
          AndConditions: z
            .intersection(
              RoutingProfileSearchConditionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of conditions which would be applied together with an AND condition.',
                }),
            )
            .exactOptional(),
          StringCondition: StringConditionSchema.exactOptional(),
        })
        .meta({
          description:
            '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
        })
        .exactOptional(),
    }),
  )
  .output(SearchRoutingProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
