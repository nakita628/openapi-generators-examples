import { os } from '@orpc/server'
import { type } from 'arktype'

export const postPasswordReset = os
  .route({ method: 'POST', path: '/password_reset/', tags: ['password_reset'], successStatus: 201 })
  .input(type({ 'format?': type("'json' | 'xlsx'"), email: type('string.email') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
