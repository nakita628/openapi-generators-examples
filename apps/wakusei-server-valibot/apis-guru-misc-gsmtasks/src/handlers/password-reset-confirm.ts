import { os } from '@orpc/server'
import * as v from 'valibot'

export const postPasswordResetConfirm = os
  .route({
    method: 'POST',
    path: '/password_reset_confirm/',
    tags: ['password_reset_confirm'],
    successStatus: 201,
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xlsx'])),
      new_password1: v.string(),
      new_password2: v.string(),
      token: v.string(),
      uidb64: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
