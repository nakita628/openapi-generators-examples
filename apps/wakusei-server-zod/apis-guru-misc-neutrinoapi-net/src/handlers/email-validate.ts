import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ email: z.string(), 'fix-typos': z.stringbool().default(false).exactOptional() }),
  )
  .output(EmailValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
