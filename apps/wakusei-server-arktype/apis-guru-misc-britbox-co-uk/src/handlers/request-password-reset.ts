import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      email: type('string').describe(
        'The email address of the primary account profile to reset the password for.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
