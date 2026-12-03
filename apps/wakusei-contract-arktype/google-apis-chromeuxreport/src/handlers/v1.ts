import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1RecordsQueryHistoryRecord = os.postV1RecordsQueryHistoryRecord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RecordsQueryRecord = os.postV1RecordsQueryRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
