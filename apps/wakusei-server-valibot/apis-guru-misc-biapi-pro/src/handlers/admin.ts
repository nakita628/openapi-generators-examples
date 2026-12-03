import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAdminJwt = os
  .route({
    method: 'POST',
    path: '/admin/jwt',
    tags: ['Authentication'],
    summary: 'Generate a jwt manage token',
    description:
      'This endpoint generates a new jwt manage token. It requires an admin manage token to be used<br><br>',
  })
  .output(
    v.pipe(
      v.looseObject({}),
      v.check((input) => ['jwt_token', 'payload'].every((key) => key in input)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
