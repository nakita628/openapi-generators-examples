import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommentsCommentId = os.getCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCommentsCommentId = os.putCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCommentsCommentId = os.deleteCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postComments = os.postComments.handler(async ({ input }) => { throw new Error('Not implemented') })
