import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetGroupQueryOutputSchema } from '../components'

export const postGetGroupQuery = os
  .route({
    method: 'POST',
    path: '/get-group-query',
    description:
      '<p>Retrieves the resource query associated with the specified resource group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroupQuery</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        GroupName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description("Don't use this parameter. Use <code>Group</code> instead."),
        ),
        Group: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
          v.description('The name or the ARN of the resource group to query.'),
        ),
      }),
    ),
  )
  .output(GetGroupQueryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
