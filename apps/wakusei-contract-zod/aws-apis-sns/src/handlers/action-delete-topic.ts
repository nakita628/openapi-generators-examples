import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTopic = os.getActionDeleteTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteTopic = os.postActionDeleteTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
