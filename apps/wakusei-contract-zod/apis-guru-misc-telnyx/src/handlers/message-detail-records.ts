import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessageDetailRecords = os.getMessageDetailRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessageDetailRecordsIdMessageBody = os.getMessageDetailRecordsIdMessageBody.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
