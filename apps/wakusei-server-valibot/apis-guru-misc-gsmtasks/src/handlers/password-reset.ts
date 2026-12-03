import { os } from '@orpc/server'
import * as v from 'valibot'

export const postPasswordReset = os
  .route({ method: 'POST', path: '/password_reset/', tags: ['password_reset'], successStatus: 201 })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xlsx'])),
      email: v.pipe(v.string(), v.email()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
