import { os } from '@orpc/server'
import * as z from 'zod'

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
      password: z.string().meta({ description: 'The new password for the account.' }),
      resetToken: z.string().meta({ description: 'The ITV reset token.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
