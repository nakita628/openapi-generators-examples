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
      name: z.string(),
      email: z.string(),
      password: z.string(),
      username: z.string(),
      active: z
        .boolean()
        .meta({
          description:
            'This param requires an admin api key in the request\nheader or it will be ignored',
        })
        .exactOptional(),
      approved: z.boolean().exactOptional(),
      user_fields: z.looseObject({ '1': z.boolean().exactOptional() }).exactOptional(),
      external_ids: z.object({}).exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      success: z.boolean(),
      active: z.boolean(),
      message: z.string(),
      user_id: z.int().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
