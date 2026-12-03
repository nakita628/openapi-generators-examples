import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupFilterSchema, ListGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const groupsListRouter = t.router({
  postGroupsList: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/]*={0,2}$/),
            v.minCodePoints(0),
            v.maxCodePoints(8192),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.pipe(
            v.array(GroupFilterSchema),
            v.description(
              '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
            ),
          ),
        }),
      ),
    )
    .output(ListGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
