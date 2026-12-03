import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupConfigurationItemSchema, PutGroupConfigurationOutputSchema } from '../components'

export const postPutGroupConfiguration = os
  .route({
    method: 'POST',
    path: '/put-group-configuration',
    description:
      '<p>Attaches a service configuration to the specified group. This occurs asynchronously, and can take time to complete. You can use <a>GetGroupConfiguration</a> to check the status of the update.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:PutGroupConfiguration</code> </p> </li> </ul>',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The name or ARN of the resource group with the configuration that you want to update.',
        ),
      'Configuration?': type(type(GroupConfigurationItemSchema).array())
        .and(type('unknown[] <= 2'))
        .describe(
          '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
        ),
    }),
  )
  .output(PutGroupConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
