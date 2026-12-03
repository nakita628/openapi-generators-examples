import { os } from '@orpc/server'
import * as v from 'valibot'

export const postActionDeleteMessageBatch = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteMessageBatch',
    description:
      '<p>Deletes up to ten messages from the specified queue. This is a batch version of <code> <a>DeleteMessage</a>.</code> The result of the action on each message is reported individually in the response.</p> <important> <p>Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> </important>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteMessageBatch'), Version: v.literal('2012-11-05') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
