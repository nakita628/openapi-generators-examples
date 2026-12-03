import { os } from '@orpc/server'
import { JsonSuccessSchema } from '../components'

export const postDefaultStreams = os
  .route({
    method: 'POST',
    path: '/default_streams',
    tags: ['channels'],
    summary: 'Add a default channel',
    description:
      'Add a channel to the set of [default channels][default-channels]\nfor new users joining the organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDefaultStreams = os
  .route({
    method: 'DELETE',
    path: '/default_streams',
    tags: ['channels'],
    summary: 'Remove a default channel',
    description:
      'Remove a channel from the set of [default channels][default-channels]\nfor new users joining the organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
