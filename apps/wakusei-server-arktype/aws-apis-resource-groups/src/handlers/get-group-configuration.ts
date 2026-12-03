import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetGroupConfigurationOutputSchema } from '../components'

export const postGetGroupConfiguration = os
  .route({
    method: 'POST',
    path: '/get-group-configuration',
    description:
      '<p>Retrieves the service configuration associated with the specified resource group. For details about the service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroupConfiguration</code> </p> </li> </ul>',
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
          'The name or the ARN of the resource group for which you want to retrive the service configuration.',
        ),
    }),
  )
  .output(GetGroupConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
