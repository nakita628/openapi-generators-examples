import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      GroupName: z
        .string()
        .regex(/[a-zA-Z0-9_\.-]+/)
        .min(1)
        .max(300)
        .meta({ description: "Don't use this parameter. Use <code>Group</code> instead." })
        .exactOptional(),
      Group: z
        .string()
        .regex(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .min(1)
        .max(1600)
        .meta({ description: 'The name or the ARN of the resource group to query.' })
        .exactOptional(),
    }),
  )
  .output(GetGroupQueryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
