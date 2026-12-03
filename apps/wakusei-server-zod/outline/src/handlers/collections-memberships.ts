import { os } from '@orpc/server'
import * as z from 'zod'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

export const postCollectionsMemberships = os
  .route({
    method: 'POST',
    path: '/collections.memberships',
    tags: ['Collections'],
    summary: 'List all collection memberships',
    description:
      "This method allows you to list a collections individual memberships. It's important to note that memberships returned from this endpoint do not include group memberships.",
  })
  .input(
    z.intersection(
      PaginationSchema,
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z
        .object({
          users: z.array(UserSchema).exactOptional(),
          memberships: z.array(MembershipSchema).exactOptional(),
        })
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
