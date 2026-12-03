import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'GroupName?': type('string')
        .and(/[a-zA-Z0-9_\.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("Deprecated - don't use this parameter. Use <code>Group</code> instead."),
      'Group?': type('string')
        .and(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The name or the ARN of the resource group to retrieve.'),
    }),
  )
  .output(GetGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
