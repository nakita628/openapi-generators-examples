import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIssue = os.getIssue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIssue = os.postIssue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssueCount = os.getIssueCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssueIssueId = os.getIssueIssueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIssueIssueId = os.deleteIssueIssueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIssueIssueIdComment = os.postIssueIssueIdComment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIssueIssueIdStatus = os.postIssueIssueIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
