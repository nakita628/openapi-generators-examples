import { os } from '@orpc/server'
import * as z from 'zod'

export const postPromoteChatMember = os
  .route({
    method: 'POST',
    path: '/promoteChatMember',
    description:
      'Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Pass *False* for all boolean parameters to demote a user. Returns *True* on success.',
  })
  .input(
    z.object({
      can_change_info: z
        .boolean()
        .meta({
          description:
            'Pass True, if the administrator can change chat title, photo and other settings',
        })
        .exactOptional(),
      can_delete_messages: z
        .boolean()
        .meta({ description: 'Pass True, if the administrator can delete messages of other users' })
        .exactOptional(),
      can_edit_messages: z
        .boolean()
        .meta({
          description:
            'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
        })
        .exactOptional(),
      can_invite_users: z
        .boolean()
        .meta({ description: 'Pass True, if the administrator can invite new users to the chat' })
        .exactOptional(),
      can_pin_messages: z
        .boolean()
        .meta({ description: 'Pass True, if the administrator can pin messages, supergroups only' })
        .exactOptional(),
      can_post_messages: z
        .boolean()
        .meta({
          description: 'Pass True, if the administrator can create channel posts, channels only',
        })
        .exactOptional(),
      can_promote_members: z
        .boolean()
        .meta({
          description:
            'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
        })
        .exactOptional(),
      can_restrict_members: z
        .boolean()
        .meta({
          description: 'Pass True, if the administrator can restrict, ban or unban chat members',
        })
        .exactOptional(),
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      is_anonymous: z
        .boolean()
        .meta({ description: "Pass *True*, if the administrator's presence in the chat is hidden" })
        .exactOptional(),
      user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
