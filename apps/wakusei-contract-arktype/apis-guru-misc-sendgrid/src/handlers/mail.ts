import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMailBatch = os.postMailBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMailBatchBatchId = os.getMailBatchBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMailSend = os.postMailSend.handler(async ({ input }) => { throw new Error('Not implemented') })
