import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuestions = os.getQuestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuestions = os.postQuestions.handler(async ({ input }) => { throw new Error('Not implemented') })
