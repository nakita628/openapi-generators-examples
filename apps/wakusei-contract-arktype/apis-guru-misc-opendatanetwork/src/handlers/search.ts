import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchV1Dataset = os.getSearchV1Dataset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchV1Question = os.getSearchV1Question.handler(async ({ input }) => { throw new Error('Not implemented') })
