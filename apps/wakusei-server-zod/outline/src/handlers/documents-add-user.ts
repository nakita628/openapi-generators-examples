import { os } from '@orpc/server'
import * as z from 'zod'
import { MembershipSchema, PermissionSchema, UserSchema } from '../components'

export const postDocumentsAddUser = os
  .route({
    method: 'POST',
    path: '/documents.add_user',
    tags: ['Documents'],
    summary: 'Add a document user',
    description: 'This method allows you to add a user membership to the specified document.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
      userId: z.uuid(),
      permission: PermissionSchema.exactOptional(),
      owner: z
        .boolean()
        .meta({
          description:
            'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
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
