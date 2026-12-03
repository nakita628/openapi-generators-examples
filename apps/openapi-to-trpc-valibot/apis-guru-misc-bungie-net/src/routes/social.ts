import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const SocialRouter = t.router({
  getSocialFriends: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSocialFriendsAddMembershipId: t.procedure
    .input(v.object({ membershipId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRemoveMembershipId: t.procedure
    .input(v.object({ membershipId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialFriendsRequests: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSocialFriendsRequestsAcceptMembershipId: t.procedure
    .input(v.object({ membershipId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsDeclineMembershipId: t.procedure
    .input(v.object({ membershipId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsRemoveMembershipId: t.procedure
    .input(v.object({ membershipId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialPlatformFriendsFriendPlatformPage: t.procedure
    .input(
      v.object({
        friendPlatform: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
