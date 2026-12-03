import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      Group: type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group from which to remove the resources.'),
      ResourceArns: type(type(ResourceArnSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The ARNs of the resources to be removed from the group.'),
    }),
  )
  .output(UngroupResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
