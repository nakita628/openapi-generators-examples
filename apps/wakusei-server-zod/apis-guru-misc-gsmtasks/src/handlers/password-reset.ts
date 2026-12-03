import { os } from '@orpc/server'
import * as z from 'zod'

export const postPasswordReset = os
  .route({ method: 'POST', path: '/password_reset/', tags: ['password_reset'], successStatus: 201 })
  .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), email: z.email() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
