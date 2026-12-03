import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupMembershipSchema, PaginationSchema, UserSchema } from '../components'

export const postGroupsMemberships = os
  .route({
    method: 'POST',
    path: '/groups.memberships',
    tags: ['Groups'],
    summary: 'List all group members',
    description: 'List and filter all the members in a group.',
  })
  .input(
    z.intersection(
      PaginationSchema,
      z.object({
        id: z
          .string()
          .meta({ description: 'Group id', examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z
        .object({
          users: z.array(UserSchema).exactOptional(),
          groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
        })
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
