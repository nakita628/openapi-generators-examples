import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIssueCommentCommentId = os.getIssueCommentCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIssueCommentCommentId = os.putIssueCommentCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIssueCommentCommentId = os.deleteIssueCommentCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
