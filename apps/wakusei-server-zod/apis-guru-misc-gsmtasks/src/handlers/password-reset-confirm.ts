import { os } from '@orpc/server'
import * as z from 'zod'

export const postPasswordResetConfirm = os
  .route({
    method: 'POST',
    path: '/password_reset_confirm/',
    tags: ['password_reset_confirm'],
    successStatus: 201,
  })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      new_password1: z.string(),
      new_password2: z.string(),
      token: z.string(),
      uidb64: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
