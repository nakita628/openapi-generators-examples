import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpaces = os.getSpaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacesCreate = os.postSpacesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesDirectory = os.getSpacesDirectory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesExistsName = os.getSpacesExistsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpacesFlagItemId = os.putSpacesFlagItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesFlagged = os.getSpacesFlagged.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesIds = os.getSpacesIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSpacesItemItemId = os.deleteSpacesItemItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpacesLikeItemId = os.putSpacesLikeItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesLikesItemId = os.getSpacesLikesItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpacesSearchAddRecent = os.putSpacesSearchAddRecent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpacesSearchCancelSearchId = os.putSpacesSearchCancelSearchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSpacesSearchRecent = os.getSpacesSearchRecent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesSearchStartBasic = os.getSpacesSearchStartBasic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSpacesSearchStartDetailed = os.getSpacesSearchStartDetailed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSpacesTopicTopicIdUpdateTags = os.putSpacesTopicTopicIdUpdateTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSpacesUnflagItemId = os.putSpacesUnflagItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpacesUnlikeItemId = os.putSpacesUnlikeItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpacesId = os.putSpacesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSpacesId = os.deleteSpacesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacesIdJoin = os.postSpacesIdJoin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacesIdLabelsAssign = os.postSpacesIdLabelsAssign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSpacesIdLabelsUnassign = os.deleteSpacesIdLabelsUnassign.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSpacesIdLeave = os.postSpacesIdLeave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacesIdParticipant = os.postSpacesIdParticipant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacesIdParticipantRemove = os.postSpacesIdParticipantRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSpacesIdParticipants = os.getSpacesIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesIdParticipantsPending = os.getSpacesIdParticipantsPending.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSpacesIdPinnedTopics = os.getSpacesIdPinnedTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesIdSearchParticipantsToAdd = os.getSpacesIdSearchParticipantsToAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSpacesIdSearchSpaceParticipants = os.getSpacesIdSearchSpaceParticipants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSpacesIdUpdateTimestamp = os.putSpacesIdUpdateTimestamp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSpacesSpaceIdParticipant = os.putSpacesSpaceIdParticipant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSpacesSpaceIdParticipantImport = os.getSpacesSpaceIdParticipantImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSpacesSpaceIdParticipantRequest = os.postSpacesSpaceIdParticipantRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSpacesSpaceIdParticipantParticipantIdDeny =
  os.postSpacesSpaceIdParticipantParticipantIdDeny.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacesSpaceIdParticipantParticipantIdGrant =
  os.postSpacesSpaceIdParticipantParticipantIdGrant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpacesSpaceIdTopic = os.postSpacesSpaceIdTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesSpaceIdTopicTopicId = os.getSpacesSpaceIdTopicTopicId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSpacesSpaceIdTopicTopicId = os.putSpacesSpaceIdTopicTopicId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSpacesSpaceIdTopicTopicIdReply = os.getSpacesSpaceIdTopicTopicIdReply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSpacesSpaceIdTopicTopicIdReply = os.postSpacesSpaceIdTopicTopicIdReply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSpacesSpaceIdTopicTopicIdReplyReplyId =
  os.putSpacesSpaceIdTopicTopicIdReplyReplyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpacesSpaceIdTopics = os.getSpacesSpaceIdTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpacesSpaceIdWelcomeboxContent = os.putSpacesSpaceIdWelcomeboxContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSpacesTopicIdPin = os.putSpacesTopicIdPin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSpacesTopicIdUnpin = os.putSpacesTopicIdUnpin.handler(async ({ input }) => { throw new Error('Not implemented') })
