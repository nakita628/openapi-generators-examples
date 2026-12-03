import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIssuesSearch = os.postIssuesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIssuesGet = os.postIssuesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIssuesSubscribe = os.postIssuesSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
