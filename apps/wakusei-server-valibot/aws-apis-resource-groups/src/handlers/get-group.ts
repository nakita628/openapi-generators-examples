import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetGroupOutputSchema } from '../components'

export const postGetGroup = os
  .route({
    method: 'POST',
    path: '/get-group',
    description:
      '<p>Returns information about a specified resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroup</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        GroupName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description("Deprecated - don't use this parameter. Use <code>Group</code> instead."),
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
          v.description('The name or the ARN of the resource group to retrieve.'),
        ),
      }),
    ),
  )
  .output(GetGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
