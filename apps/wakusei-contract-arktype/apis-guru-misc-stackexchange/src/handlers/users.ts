import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersModerators = os.getUsersModerators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersModeratorsElected = os.getUsersModeratorsElected.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIds = os.getUsersIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsAnswers = os.getUsersIdsAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsAssociated = os.getUsersIdsAssociated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsBadges = os.getUsersIdsBadges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsComments = os.getUsersIdsComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsCommentsToid = os.getUsersIdsCommentsToid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsFavorites = os.getUsersIdsFavorites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsMentioned = os.getUsersIdsMentioned.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsMerges = os.getUsersIdsMerges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsQuestions = os.getUsersIdsQuestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsQuestionsFeatured = os.getUsersIdsQuestionsFeatured.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdsQuestionsNoAnswers = os.getUsersIdsQuestionsNoAnswers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdsQuestionsUnaccepted = os.getUsersIdsQuestionsUnaccepted.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdsQuestionsUnanswered = os.getUsersIdsQuestionsUnanswered.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdsReputation = os.getUsersIdsReputation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsReputationHistory = os.getUsersIdsReputationHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdsSuggestedEdits = os.getUsersIdsSuggestedEdits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdsTags = os.getUsersIdsTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdsTimeline = os.getUsersIdsTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdInbox = os.getUsersIdInbox.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdInboxUnread = os.getUsersIdInboxUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdNotifications = os.getUsersIdNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdNotificationsUnread = os.getUsersIdNotificationsUnread.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdPrivileges = os.getUsersIdPrivileges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdReputationHistoryFull = os.getUsersIdReputationHistoryFull.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdTagsTagsTopAnswers = os.getUsersIdTagsTagsTopAnswers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdTagsTagsTopQuestions = os.getUsersIdTagsTagsTopQuestions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdTopAnswerTags = os.getUsersIdTopAnswerTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdTopQuestionTags = os.getUsersIdTopQuestionTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdWritePermissions = os.getUsersIdWritePermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
