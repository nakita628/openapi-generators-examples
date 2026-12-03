import { os } from '@orpc/server'
import * as v from 'valibot'
import { RegistrationAccountSchema, RegistrationUserSchema } from '../components'

export const postRegister = os
  .route({ method: 'POST', path: '/register/', tags: ['register'], successStatus: 201 })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xlsx'])),
      account: RegistrationAccountSchema,
      token: v.pipe(v.string(), v.metadata({ readOnly: true })),
      user: RegistrationUserSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
