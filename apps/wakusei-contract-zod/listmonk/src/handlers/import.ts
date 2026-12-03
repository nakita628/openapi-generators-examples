import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImportSubscribers = os.getImportSubscribers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImportSubscribers = os.postImportSubscribers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteImportSubscribers = os.deleteImportSubscribers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImportSubscribersLogs = os.getImportSubscribersLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
