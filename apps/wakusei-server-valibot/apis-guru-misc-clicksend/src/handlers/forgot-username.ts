import { os } from '@orpc/server'
import * as v from 'valibot'

export const putForgotUsername = os
  .route({
    method: 'PUT',
    path: '/forgot-username',
    tags: ['Forgot Account'],
    summary: 'Forgot Username',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          country: v.pipe(
            v.string(),
            v.description(
              'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
            ),
          ),
          email: v.pipe(
            v.string(),
            v.description('Your email. This is required if phone_number is not present.'),
          ),
          phone_number: v.pipe(
            v.number(),
            v.description('Your phone number. This is required if email is not present.'),
          ),
        }),
      ),
      v.metadata({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
