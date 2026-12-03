import { os } from '@orpc/server'
import { type } from 'arktype'

export const postVerifyEmail = os
  .route({
    method: 'POST',
    path: '/verify-email',
    tags: ['support'],
    description:
      'When an account is created an email is sent to the email address of the new account.\nThis contains a link, which once clicked, verifies the email address of the account is correct.\n\nThe link contains a token as a query parameter which should be passed as the authorization\nbearer token to this endpoint to complete email verification.\n\nThe token has en expiry, so if the link is not clicked before it expires, the account holder\nmay need to request a new verification email be sent. This can be done via the endpoint\n/account/request-email-verification.\n',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
