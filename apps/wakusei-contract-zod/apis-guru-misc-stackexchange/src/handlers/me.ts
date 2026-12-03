import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAnswers = os.getMeAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAssociated = os.getMeAssociated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeBadges = os.getMeBadges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeComments = os.getMeComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeCommentsToId = os.getMeCommentsToId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFavorites = os.getMeFavorites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInbox = os.getMeInbox.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeInboxUnread = os.getMeInboxUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMentioned = os.getMeMentioned.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeMerges = os.getMeMerges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeNotifications = os.getMeNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeNotificationsUnread = os.getMeNotificationsUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePrivileges = os.getMePrivileges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeQuestions = os.getMeQuestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeQuestionsFeatured = os.getMeQuestionsFeatured.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeQuestionsNoAnswers = os.getMeQuestionsNoAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeQuestionsUnaccepted = os.getMeQuestionsUnaccepted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeQuestionsUnanswered = os.getMeQuestionsUnanswered.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeReputation = os.getMeReputation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeReputationHistory = os.getMeReputationHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeReputationHistoryFull = os.getMeReputationHistoryFull.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeSuggestedEdits = os.getMeSuggestedEdits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTags = os.getMeTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTagsTagsTopAnswers = os.getMeTagsTagsTopAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTagsTagsTopQuestions = os.getMeTagsTagsTopQuestions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeTimeline = os.getMeTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTopAnswerTags = os.getMeTopAnswerTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTopQuestionTags = os.getMeTopQuestionTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeWritePermissions = os.getMeWritePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
