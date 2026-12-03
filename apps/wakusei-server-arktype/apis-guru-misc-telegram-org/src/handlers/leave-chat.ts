import { os } from '@orpc/server'
import { type } from 'arktype'

export const postLeaveChat = os
  .route({
    method: 'POST',
    path: '/leaveChat',
    description:
      'Use this method for your bot to leave a group, supergroup or channel. Returns *True* on success.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
