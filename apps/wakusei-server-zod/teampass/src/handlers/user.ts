import { os } from '@orpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

export const getUserList = os
  .route({
    method: 'GET',
    path: '/user/list',
    summary: 'List users (admin only)',
    successDescription: 'User list (sensitive columns are never returned)',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
