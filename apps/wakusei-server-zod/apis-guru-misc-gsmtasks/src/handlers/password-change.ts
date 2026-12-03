import { os } from '@orpc/server'
import * as z from 'zod'

export const postPasswordChange = os
  .route({
    method: 'POST',
    path: '/password_change/',
    tags: ['password_change'],
    successStatus: 201,
  })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      new_password1: z.string(),
      new_password2: z.string(),
      old_password: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
