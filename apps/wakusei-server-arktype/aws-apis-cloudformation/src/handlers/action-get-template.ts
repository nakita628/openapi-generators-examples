import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=GetTemplate',
    description:
      "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    type({
      'StackName?': type('string'),
      'ChangeSetName?': type('string')
        .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'TemplateStage?': type("'Original' | 'Processed'"),
      Action: type("'GetTemplate'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=GetTemplate',
    description:
      "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetTemplate'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
