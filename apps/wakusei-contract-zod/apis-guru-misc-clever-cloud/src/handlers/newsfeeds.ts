import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNewsfeedsBlog = os.getNewsfeedsBlog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNewsfeedsEngineering = os.getNewsfeedsEngineering.handler(async ({ input }) => { throw new Error('Not implemented') })
