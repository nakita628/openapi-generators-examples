import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCancelUpdateStack = os
  .route({
    method: 'GET',
    path: '/#Action=CancelUpdateStack',
    description:
      '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackName: v.string(),
      ClientRequestToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      ),
      Action: v.literal('CancelUpdateStack'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelUpdateStack = os
  .route({
    method: 'POST',
    path: '/#Action=CancelUpdateStack',
    description:
      '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CancelUpdateStack'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
