import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSocialFriends = os.getSocialFriends.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSocialFriendsAddMembershipId = os.postSocialFriendsAddMembershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSocialFriendsRemoveMembershipId = os.postSocialFriendsRemoveMembershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSocialFriendsRequests = os.getSocialFriendsRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSocialFriendsRequestsAcceptMembershipId =
  os.postSocialFriendsRequestsAcceptMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSocialFriendsRequestsDeclineMembershipId =
  os.postSocialFriendsRequestsDeclineMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSocialFriendsRequestsRemoveMembershipId =
  os.postSocialFriendsRequestsRemoveMembershipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSocialPlatformFriendsFriendPlatformPage =
  os.getSocialPlatformFriendsFriendPlatformPage.handler(async ({ input }) => { throw new Error('Not implemented') })
