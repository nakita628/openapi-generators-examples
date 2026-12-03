import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, UserRoleSchema, UserSchema } from '../components'

export const postUsersUpdateRole = os
  .route({
    method: 'POST',
    path: '/users.update_role',
    tags: ['Users'],
    summary: 'Change a users role',
    description: 'Change the role of a user, only available to admin authorization.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the user.' }),
      role: UserRoleSchema,
    }),
  )
  .output(
    z.object({ data: UserSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
