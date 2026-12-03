import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuestions = os.getQuestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsFeatured = os.getQuestionsFeatured.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsNoAnswers = os.getQuestionsNoAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsUnanswered = os.getQuestionsUnanswered.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsIds = os.getQuestionsIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsIdsAnswers = os.getQuestionsIdsAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsIdsComments = os.getQuestionsIdsComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsIdsLinked = os.getQuestionsIdsLinked.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsIdsRelated = os.getQuestionsIdsRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuestionsIdsTimeline = os.getQuestionsIdsTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
