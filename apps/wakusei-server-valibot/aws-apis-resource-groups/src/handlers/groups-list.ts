import { os } from '@orpc/server'
import * as v from 'valibot'
import { GroupFilterSchema, ListGroupsOutputSchema } from '../components'

export const postGroupsList = os
  .route({
    method: 'POST',
    path: '/groups-list',
    description:
      '<p>Returns a list of existing Resource Groups in your account.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:ListGroups</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9+\/]*={0,2}$/),
          v.minCodePoints(0),
          v.maxCodePoints(8192),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.array(GroupFilterSchema),
          v.description(
            '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
          ),
        ),
      ),
    }),
  )
  .output(ListGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
