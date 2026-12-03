import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'GroupName?': type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("Don't use this parameter. Use <code>Group</code> instead."),
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group to modify.'),
      'Description?': type('string')
        .and(/[\sa-zA-Z0-9_\.-]*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        ),
    }),
  )
  .output(UpdateGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
