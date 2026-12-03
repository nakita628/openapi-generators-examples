import { os } from '@orpc/server'
import * as v from 'valibot'
import { InviteSchema } from '../components'

export const postInvites = os
  .route({
    method: 'POST',
    path: '/invites',
    tags: ['Invites'],
    summary: 'Create user invite',
    description:
      'Invites an existing external user to join an enterprise.\n\nThe user must already have a Box account and cannot be\npart of another enterprise. Once invited, the user receives\nan email and is prompted to accept the invitation in\nthe Box web application.\n\nIf `is_auto_roll_in_enabled` is set to `true`, the user does not have to\naccept the invitation and is added to the enterprise automatically after\n14 days. Only unmanaged users can be invited this way. An unmanaged user\nis a free user whose email domain matches one of the enterprise\'s\ndomains. Availability depends on the enterprise\'s plan.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
    successDescription: 'Returns a new invite object.',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      enterprise: v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the enterprise.'),
            v.metadata({ examples: ['1232234'] }),
          ),
        }),
        v.description('The enterprise to invite the user to.'),
      ),
      actionable_by: v.pipe(
        v.pipe(
          v.looseObject({
            login: v.optional(
              v.pipe(
                v.string(),
                v.description('The login of the invited user.'),
                v.metadata({ examples: ['john@example.com'] }),
              ),
            ),
          }),
          v.check((input) => ['id'].every((key) => key in input)),
        ),
        v.description('The user to invite.'),
      ),
      is_auto_roll_in_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(InviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitesInviteId = os
  .route({
    method: 'GET',
    path: '/invites/{invite_id}',
    tags: ['Invites'],
    summary: 'Get user invite status',
    description: 'Returns the status of a user invite.',
    successDescription: 'Returns an invite object.',
  })
  .input(
    v.object({
      invite_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(InviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
