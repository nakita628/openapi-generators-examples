import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmailValidateResponseSchema } from '../components'

export const getEmailValidate = os
  .route({
    method: 'GET',
    path: '/email-validate',
    tags: ['Data Tools'],
    summary: 'Email Validate',
    description: 'Parse, validate and clean an email address',
  })
  .input(
    type({
      email: type('string'),
      'fix-typos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(EmailValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
