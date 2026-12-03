import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const collectionsMembershipsRouter = t.router({
  postCollectionsMemberships: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
