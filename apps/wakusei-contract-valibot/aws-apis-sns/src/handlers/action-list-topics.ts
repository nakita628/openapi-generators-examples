import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListTopics = os.getActionListTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListTopics = os.postActionListTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
