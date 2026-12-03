import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTopicCreated = os.postTopicCreated.handler(async ({ input }) => { throw new Error('Not implemented') })
