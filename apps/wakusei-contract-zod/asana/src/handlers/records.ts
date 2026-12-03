import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRecords = os.postRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecordsRecordGid = os.getRecordsRecordGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecordsRecordGid = os.putRecordsRecordGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRecordsRecordGid = os.deleteRecordsRecordGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecordsRecordGidStories = os.getRecordsRecordGidStories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRecordsRecordGidStories = os.postRecordsRecordGidStories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
