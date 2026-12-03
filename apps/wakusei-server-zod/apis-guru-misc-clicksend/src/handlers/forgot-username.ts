import { os } from '@orpc/server'
import * as z from 'zod'

export const putForgotUsername = os
  .route({
    method: 'PUT',
    path: '/forgot-username',
    tags: ['Forgot Account'],
    summary: 'Forgot Username',
  })
  .input(
    z
      .object({
        country: z
          .string()
          .meta({
            description:
              'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Your email. This is required if phone_number is not present.' })
          .exactOptional(),
        phone_number: z
          .number()
          .meta({ description: 'Your phone number. This is required if email is not present.' })
          .exactOptional(),
      })
      .meta({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
