import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      email: v.pipe(
        v.string(),
        v.description(
          'The email address of the primary account profile to reset the password for.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
