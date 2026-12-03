import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLeaveChat = os
  .route({
    method: 'POST',
    path: '/leaveChat',
    description:
      'Use this method for your bot to leave a group, supergroup or channel. Returns *True* on success.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
