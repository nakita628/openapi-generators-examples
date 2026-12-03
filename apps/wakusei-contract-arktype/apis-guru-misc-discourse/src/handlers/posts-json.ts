import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPostsJson = os.getPostsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostsJson = os.postPostsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
