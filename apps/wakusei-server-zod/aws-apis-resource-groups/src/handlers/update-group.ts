import { os } from '@orpc/server'
import * as z from 'zod'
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
        .meta({ description: 'The name or the ARN of the resource group to modify.' })
        .exactOptional(),
      Description: z
        .string()
        .regex(/[\sa-zA-Z0-9_\.-]*/)
        .max(1024)
        .meta({
          description:
            'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
