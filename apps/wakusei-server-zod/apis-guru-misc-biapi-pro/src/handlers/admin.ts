import { os } from '@orpc/server'
import * as z from 'zod'

export const postAdminJwt = os
  .route({
    method: 'POST',
    path: '/admin/jwt',
    tags: ['Authentication'],
    summary: 'Generate a jwt manage token',
    description:
      'This endpoint generates a new jwt manage token. It requires an admin manage token to be used<br><br>',
  })
  .output(z.looseObject({}).refine((val) => ['jwt_token', 'payload'].every((key) => key in val)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
