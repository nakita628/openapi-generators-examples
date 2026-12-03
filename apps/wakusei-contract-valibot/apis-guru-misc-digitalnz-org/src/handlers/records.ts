import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecordsRecordIdFormat = os.getRecordsRecordIdFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecordsRecordIdMoreLikeThisFormat = os.getRecordsRecordIdMoreLikeThisFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
