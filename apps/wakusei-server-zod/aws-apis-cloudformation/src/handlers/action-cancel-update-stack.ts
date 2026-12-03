import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelUpdateStack = os
  .route({
    method: 'GET',
    path: '/#Action=CancelUpdateStack',
    description:
      '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z.string(),
      ClientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128)
        .exactOptional(),
      Action: z.literal('CancelUpdateStack'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('CancelUpdateStack'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
