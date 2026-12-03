import { os } from '@orpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Account'],
    summary: 'Get current user',
    description: 'Get current logged user, as `User` object',
    successDescription: 'Success',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMe = os
  .route({
    method: 'POST',
    path: '/me',
    tags: ['Account'],
    summary: 'Update current user',
    description: 'Update current user informations',
    successDescription: 'Success',
  })
  .input(
    z.object({
      civility: z.string().exactOptional(),
      firstname: z.string().exactOptional(),
      lastname: z.string().exactOptional(),
      password: z.string().exactOptional(),
      email: z.email().exactOptional(),
      image: z.file().exactOptional(),
      metadata: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            )
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
