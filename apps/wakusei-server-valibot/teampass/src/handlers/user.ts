import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const getUserList = os
  .route({
    method: 'GET',
    path: '/user/list',
    summary: 'List users (admin only)',
    successDescription: 'User list (sensitive columns are never returned)',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
      ),
    }),
  )
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
