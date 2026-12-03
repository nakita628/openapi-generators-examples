import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCancelUpdateStack = os
  .route({
    method: 'GET',
    path: '/#Action=CancelUpdateStack',
    description:
      '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      StackName: type('string'),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'CancelUpdateStack'"),
      Version: type("'2010-05-15'"),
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
  .input(type({ Action: type("'CancelUpdateStack'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
