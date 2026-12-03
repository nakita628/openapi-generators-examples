import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      enterprise: type({ id: type('string').describe('The ID of the enterprise.') }).describe(
        'The enterprise to invite the user to.',
      ),
      actionable_by: type({
        'login?': type('string').describe('The login of the invited user.'),
        id: 'unknown',
      }).describe('The user to invite.'),
      'is_auto_roll_in_enabled?': type('boolean').describe(
        "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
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
    type({
      invite_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(InviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
