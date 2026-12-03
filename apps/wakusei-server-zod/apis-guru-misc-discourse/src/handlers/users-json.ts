import { os } from '@orpc/server'
import * as z from 'zod'

export const postUsersJson = os
  .route({
    method: 'POST',
    path: '/users.json',
    tags: ['Users'],
    summary: 'Creates a user',
    successDescription: 'user created',
  })
  .input(
    z.strictObject({
      active: z
        .boolean()
        .meta({
          description:
            'This param requires an api key in the request header\nor it will be ignored',
        })
        .exactOptional(),
      approved: z.boolean().exactOptional(),
      email: z.string(),
      external_ids: z.object({}).exactOptional(),
      name: z.string(),
      password: z.string(),
      'user_fields[1]': z.boolean().exactOptional(),
      username: z.string(),
    }),
  )
  .output(
    z.strictObject({
      active: z.boolean(),
      message: z.string(),
      success: z.boolean(),
      user_id: z.int().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
