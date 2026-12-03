import { os } from '@orpc/server'
import * as v from 'valibot'
import { UpdateGroupOutputSchema } from '../components'

export const postUpdateGroup = os
  .route({
    method: 'POST',
    path: '/update-group',
    description:
      '<p>Updates the description for an existing group. You cannot update the name of a resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UpdateGroup</code> </p> </li> </ul>',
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
          v.description('The name or the ARN of the resource group to modify.'),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.regex(/[\sa-zA-Z0-9_\.-]*/), v.maxCodePoints(1024)),
          v.description(
            'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
          ),
        ),
      }),
    ),
  )
  .output(UpdateGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
