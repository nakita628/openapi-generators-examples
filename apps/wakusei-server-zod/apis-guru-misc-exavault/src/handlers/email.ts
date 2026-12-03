import { os } from '@orpc/server'
import * as z from 'zod'
import { EmptyResponseSchema } from '../components'

export const postEmailReferral = os
  .route({
    method: 'POST',
    path: '/email/referral',
    tags: ['Email'],
    summary: 'Send referral email to a given address',
    description:
      "Invite a friend to sign up for a free trial of ExaVault. Send a [referral](/lp/referafriend/) email to an email address. If the recipient signs up for ExaVault, we'll apply a credit to your account for the referral. ",
    successStatus: 201,
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      emails: z.array(z.email()),
      message: z
        .string()
        .meta({
          examples: [
            'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
          ],
        }),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailWelcomeUsername = os
  .route({
    method: 'POST',
    path: '/email/welcome/{username}',
    tags: ['Email'],
    summary: 'Resend welcome email to specific user',
    description:
      'Send a welcome email to a user. The contents of the welcome email can be set by [PATCH /accounts](#operation/updateAccount).',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(z.object({ username: z.string() }))
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
