import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postScope = os.postScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScopeJob = os.getScopeJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScopeJob = os.postScopeJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putScopeJob = os.putScopeJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScopeJob = os.deleteScopeJob.handler(async ({ input }) => { throw new Error('Not implemented') })
