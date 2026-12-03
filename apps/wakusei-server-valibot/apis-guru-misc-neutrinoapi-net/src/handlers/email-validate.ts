import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      email: v.string(),
      'fix-typos': v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(EmailValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
