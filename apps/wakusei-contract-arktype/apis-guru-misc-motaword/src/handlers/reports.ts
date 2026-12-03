import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postReportsFilter = os.postReportsFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportsLanguagePairs = os.postReportsLanguagePairs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportsProjects = os.postReportsProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportsQa = os.postReportsQa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportsUsers = os.postReportsUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
