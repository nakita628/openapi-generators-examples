import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const SocialRouter = t.router({
  getSocialFriends: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSocialFriendsAddMembershipId: t.procedure
    .input(z.object({ membershipId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRemoveMembershipId: t.procedure
    .input(z.object({ membershipId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialFriendsRequests: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSocialFriendsRequestsAcceptMembershipId: t.procedure
    .input(z.object({ membershipId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsDeclineMembershipId: t.procedure
    .input(z.object({ membershipId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsRemoveMembershipId: t.procedure
    .input(z.object({ membershipId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialPlatformFriendsFriendPlatformPage: t.procedure
    .input(z.object({ friendPlatform: z.int32(), page: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
