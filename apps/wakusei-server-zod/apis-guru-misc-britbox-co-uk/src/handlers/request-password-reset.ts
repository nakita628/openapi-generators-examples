import { os } from '@orpc/server'
import * as z from 'zod'

export const postRequestPasswordReset = os
  .route({
    method: 'POST',
    path: '/request-password-reset',
    tags: ['support'],
    description:
      'Request the password of an account\'s primary profile be reset.\n\nShould be called when a user has forgotten their password.\n\nThis will send an email with a password reset link to the email address of the\nprimary profile of an account.\n\nThe link, once clicked, should take the user to the "reset-password" page of the\nwebsite. Here they will enter their new password and submit to the /reset-password\nendpoint here, along with the password reset token provided in the original link.\n',
    successStatus: 204,
  })
  .input(
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      email: z
        .string()
        .meta({
          description:
            'The email address of the primary account profile to reset the password for.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
