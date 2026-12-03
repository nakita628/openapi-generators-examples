import { os } from '@orpc/server'
import * as z from 'zod'
import { ResourceArnSchema, UngroupResourcesOutputSchema } from '../components'

export const postUngroupResources = os
  .route({
    method: 'POST',
    path: '/ungroup-resources',
    description:
      "<p>Removes the specified resources from the specified group. This operation works only with static groups that you populated using the <a>GroupResources</a> operation. It doesn't work with any resource groups that are automatically populated by tag-based or CloudFormation stack-based queries.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UngroupResources</code> </p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Group: z
        .string()
        .regex(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .min(1)
        .max(1600)
        .meta({
          description:
            'The name or the ARN of the resource group from which to remove the resources.',
        }),
      ResourceArns: z
        .array(ResourceArnSchema)
        .min(1)
        .max(10)
        .meta({ description: 'The ARNs of the resources to be removed from the group.' }),
    }),
  )
  .output(UngroupResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
