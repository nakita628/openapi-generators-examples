import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get2ComplianceJobs = os.get2ComplianceJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2ComplianceJobs = os.post2ComplianceJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2ComplianceJobsId = os.get2ComplianceJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2DmConversations = os.post2DmConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2DmConversationsWithParticipantIdDmEvents =
  os.get2DmConversationsWithParticipantIdDmEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2DmConversationsWithParticipantIdMessages =
  os.post2DmConversationsWithParticipantIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2DmConversationsDmConversationIdMessages =
  os.post2DmConversationsDmConversationIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2DmConversationsIdDmEvents = os.get2DmConversationsIdDmEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2DmEvents = os.get2DmEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2Lists = os.post2Lists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2ListsId = os.get2ListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const put2ListsId = os.put2ListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2ListsId = os.delete2ListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2ListsIdFollowers = os.get2ListsIdFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2ListsIdMembers = os.get2ListsIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2ListsIdMembers = os.post2ListsIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2ListsIdMembersUserId = os.delete2ListsIdMembersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2ListsIdTweets = os.get2ListsIdTweets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2OpenapiJson = os.get2OpenapiJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2Spaces = os.get2Spaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2SpacesByCreatorIds = os.get2SpacesByCreatorIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2SpacesSearch = os.get2SpacesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2SpacesId = os.get2SpacesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2SpacesIdBuyers = os.get2SpacesIdBuyers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2SpacesIdTweets = os.get2SpacesIdTweets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2Tweets = os.get2Tweets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2Tweets = os.post2Tweets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsComplianceStream = os.get2TweetsComplianceStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2TweetsCountsAll = os.get2TweetsCountsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsCountsRecent = os.get2TweetsCountsRecent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsFirehoseStream = os.get2TweetsFirehoseStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsLabelStream = os.get2TweetsLabelStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsSampleStream = os.get2TweetsSampleStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsSample10Stream = os.get2TweetsSample10Stream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsSearchAll = os.get2TweetsSearchAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsSearchRecent = os.get2TweetsSearchRecent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsSearchStream = os.get2TweetsSearchStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsSearchStreamRules = os.get2TweetsSearchStreamRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post2TweetsSearchStreamRules = os.post2TweetsSearchStreamRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2TweetsId = os.get2TweetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2TweetsId = os.delete2TweetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsIdLikingUsers = os.get2TweetsIdLikingUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsIdQuoteTweets = os.get2TweetsIdQuoteTweets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2TweetsIdRetweetedBy = os.get2TweetsIdRetweetedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const put2TweetsTweetIdHidden = os.put2TweetsTweetIdHidden.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2Users = os.get2Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersBy = os.get2UsersBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersByUsernameUsername = os.get2UsersByUsernameUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2UsersComplianceStream = os.get2UsersComplianceStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2UsersMe = os.get2UsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersId = os.get2UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersIdBlocking = os.get2UsersIdBlocking.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2UsersIdBlocking = os.post2UsersIdBlocking.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersIdBookmarks = os.get2UsersIdBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2UsersIdBookmarks = os.post2UsersIdBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2UsersIdBookmarksTweetId = os.delete2UsersIdBookmarksTweetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2UsersIdFollowedLists = os.get2UsersIdFollowedLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2UsersIdFollowedLists = os.post2UsersIdFollowedLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const delete2UsersIdFollowedListsListId = os.delete2UsersIdFollowedListsListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2UsersIdFollowers = os.get2UsersIdFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersIdFollowing = os.get2UsersIdFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2UsersIdFollowing = os.post2UsersIdFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersIdLikedTweets = os.get2UsersIdLikedTweets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2UsersIdLikes = os.post2UsersIdLikes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2UsersIdLikesTweetId = os.delete2UsersIdLikesTweetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2UsersIdListMemberships = os.get2UsersIdListMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2UsersIdMentions = os.get2UsersIdMentions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersIdMuting = os.get2UsersIdMuting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2UsersIdMuting = os.post2UsersIdMuting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersIdOwnedLists = os.get2UsersIdOwnedLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersIdPinnedLists = os.get2UsersIdPinnedLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post2UsersIdPinnedLists = os.post2UsersIdPinnedLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2UsersIdPinnedListsListId = os.delete2UsersIdPinnedListsListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post2UsersIdRetweets = os.post2UsersIdRetweets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2UsersIdRetweetsSourceTweetId = os.delete2UsersIdRetweetsSourceTweetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get2UsersIdTimelinesReverseChronological =
  os.get2UsersIdTimelinesReverseChronological.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get2UsersIdTweets = os.get2UsersIdTweets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2UsersSourceUserIdBlockingTargetUserId =
  os.delete2UsersSourceUserIdBlockingTargetUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2UsersSourceUserIdFollowingTargetUserId =
  os.delete2UsersSourceUserIdFollowingTargetUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete2UsersSourceUserIdMutingTargetUserId =
  os.delete2UsersSourceUserIdMutingTargetUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
