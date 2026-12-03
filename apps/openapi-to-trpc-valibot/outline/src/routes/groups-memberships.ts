import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupMembershipSchema, PaginationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsMembershipsRouter = t.router({
  postGroupsMemberships: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Group id'),
            v.metadata({ examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
          ),
          query: v.optional(
            v.pipe(
              v.string(),
              v.description('Filter memberships by user names'),
              v.metadata({ examples: ['jenny'] }),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              users: v.array(UserSchema),
              groupMemberships: v.array(GroupMembershipSchema),
            }),
          ),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
