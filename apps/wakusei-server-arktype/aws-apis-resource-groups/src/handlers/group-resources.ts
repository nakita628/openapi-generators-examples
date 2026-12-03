import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupResourcesOutputSchema, ResourceArnSchema } from '../components'

export const postGroupResources = os
  .route({
    method: 'POST',
    path: '/group-resources',
    description:
      "<p>Adds the specified resources to the specified group.</p> <important> <p>You can use this operation with only resource groups that are configured with the following types:</p> <ul> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> </ul> <p>Other resource group type and resource types aren't currently supported by this operation.</p> </important> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GroupResources</code> </p> </li> </ul>",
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
        .describe('The name or the ARN of the resource group to add resources to.'),
      ResourceArns: type(type(ResourceArnSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The list of ARNs of the resources to be added to the group. '),
    }),
  )
  .output(GroupResourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
