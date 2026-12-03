import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIdentityGet = os.postIdentityGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityDocumentsUploadsGet = os.postIdentityDocumentsUploadsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdentityMatch = os.postIdentityMatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityMatchList = os.postIdentityMatchList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityRefresh = os.postIdentityRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
