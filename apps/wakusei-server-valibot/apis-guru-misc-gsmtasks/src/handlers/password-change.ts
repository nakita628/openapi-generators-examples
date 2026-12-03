import { os } from '@orpc/server'
import * as v from 'valibot'

export const postPasswordChange = os
  .route({
    method: 'POST',
    path: '/password_change/',
    tags: ['password_change'],
    successStatus: 201,
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xlsx'])),
      new_password1: v.string(),
      new_password2: v.string(),
      old_password: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
