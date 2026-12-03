import { os } from '@orpc/server'
import * as z from 'zod'
import { MembershipSchema, PermissionSchema, UserSchema } from '../components'

export const postCollectionsAddUser = os
  .route({
    method: 'POST',
    path: '/collections.add_user',
    tags: ['Collections'],
    summary: 'Add a collection user',
    description: 'This method allows you to add a user membership to the specified collection.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to add to the collection' }),
      permission: PermissionSchema.exactOptional(),
      owner: z
        .boolean()
        .meta({
          description:
            'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          users: z.array(UserSchema).exactOptional(),
          memberships: z.array(MembershipSchema).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
