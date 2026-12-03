import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnswers = os.getAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnswersIds = os.getAnswersIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnswersIdsComments = os.getAnswersIdsComments.handler(async ({ input }) => { throw new Error('Not implemented') })
