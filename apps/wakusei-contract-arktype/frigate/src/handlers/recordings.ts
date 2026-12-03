import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecordingsStorage = os.getRecordingsStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecordingsSummary = os.getRecordingsSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecordingsUnavailable = os.getRecordingsUnavailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRecordingsStartStartEndEnd = os.deleteRecordingsStartStartEndEnd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
