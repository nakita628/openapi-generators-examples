import { os } from '@orpc/server'
import * as z from 'zod'
import { UpdateAccountSettingsOutputSchema } from '../components'

export const postUpdateAccountSettings = os
  .route({
    method: 'POST',
    path: '/update-account-settings',
    description:
      '<p>Turns on or turns off optional features in Resource Groups.</p> <p>The preceding example shows that the request to turn on group lifecycle events is <code>IN_PROGRESS</code>. You can call the <a>GetAccountSettings</a> operation to check for completion by looking for <code>GroupLifecycleEventsStatus</code> to change to <code>ACTIVE</code>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GroupLifecycleEventsDesiredStatus: z
        .enum(['ACTIVE', 'INACTIVE'])
        .meta({
          description:
            'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateAccountSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
