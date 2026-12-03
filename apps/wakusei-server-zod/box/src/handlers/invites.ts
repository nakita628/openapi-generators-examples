import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      enterprise: z
        .object({
          id: z.string().meta({ description: 'The ID of the enterprise.', examples: ['1232234'] }),
        })
        .meta({ description: 'The enterprise to invite the user to.' }),
      actionable_by: z
        .looseObject({
          login: z
            .string()
            .meta({ description: 'The login of the invited user.', examples: ['john@example.com'] })
            .exactOptional(),
        })
        .refine((val) => ['id'].every((key) => key in val))
        .meta({ description: 'The user to invite.' }),
      is_auto_roll_in_enabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
          examples: [true],
        })
        .exactOptional(),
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
    z.object({
      invite_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(InviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
