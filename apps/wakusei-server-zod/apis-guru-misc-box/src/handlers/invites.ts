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
      'Invites an existing external user to join an enterprise.\n\nThe existing user can not be part of another enterprise and\nmust already have a Box account. Once invited, the user will receive an\nemail and are prompted to accept the invitation within the\nBox web application.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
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
      actionable_by: z
        .looseObject({
          login: z
            .string()
            .meta({ description: 'The login of the invited user', examples: ['john@example.com'] })
            .exactOptional(),
        })
        .refine((val) => ['id'].every((key) => key in val))
        .meta({ description: 'The user to invite' }),
      enterprise: z
        .object({
          id: z.string().meta({ description: 'The ID of the enterprise', examples: ['1232234'] }),
        })
        .meta({ description: 'The enterprise to invite the user to' }),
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
    successDescription: 'Returns an invite object',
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
