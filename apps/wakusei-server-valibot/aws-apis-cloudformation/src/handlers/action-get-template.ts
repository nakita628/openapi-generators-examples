import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=GetTemplate',
    description:
      "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackName: v.optional(v.string()),
      ChangeSetName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
      ),
      TemplateStage: v.optional(v.picklist(['Original', 'Processed'])),
      Action: v.literal('GetTemplate'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
