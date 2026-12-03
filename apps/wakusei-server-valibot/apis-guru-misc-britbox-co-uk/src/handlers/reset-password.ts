import { os } from '@orpc/server'
import * as v from 'valibot'

export const postResetPassword = os
  .route({
    method: 'POST',
    path: '/reset-password',
    tags: ['support'],
    description:
      'When a user requests to reset their password via the /request-password-reset endpoint, an\nemail is sent to the email address of the primary profile of the account. This email contains a link\nwith a reset token as query parameter. The link should take the user to the "reset-password"\npage of the website.\n\nFrom the reset-password page a user should enter the new password they wish to use. \nIt should then be submitted to this endpoint,\nalong with the reset token from the email link. \nThe token should be provided in the body as resetToken property.\n',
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
      password: v.pipe(v.string(), v.description('The new password for the account.')),
      resetToken: v.pipe(v.string(), v.description('The ITV reset token.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
