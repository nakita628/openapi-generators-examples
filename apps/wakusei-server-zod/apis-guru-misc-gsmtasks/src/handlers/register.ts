import { os } from '@orpc/server'
import * as z from 'zod'
import { RegistrationAccountSchema, RegistrationUserSchema } from '../components'

export const postRegister = os
  .route({ method: 'POST', path: '/register/', tags: ['register'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: RegistrationAccountSchema,
      token: z.string().meta({ readOnly: true }),
      user: RegistrationUserSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
