import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdapters = os.getAdapters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdapters = os.postAdapters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdaptersName = os.getAdaptersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdaptersName = os.putAdaptersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdaptersName = os.deleteAdaptersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdaptersNameStatus = os.getAdaptersNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdaptersNameLogs = os.getAdaptersNameLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdaptersNameMcp = os.postAdaptersNameMcp.handler(async ({ input }) => { throw new Error('Not implemented') })
