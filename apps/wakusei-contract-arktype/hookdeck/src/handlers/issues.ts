import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIssues = os.getIssues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssuesCount = os.getIssuesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssuesId = os.getIssuesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIssuesId = os.putIssuesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIssuesId = os.deleteIssuesId.handler(async ({ input }) => { throw new Error('Not implemented') })
