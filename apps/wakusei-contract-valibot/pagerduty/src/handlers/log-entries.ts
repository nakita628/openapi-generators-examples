import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogEntries = os.getLogEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogEntriesId = os.getLogEntriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLogEntriesIdChannel = os.putLogEntriesIdChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
