import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV3MailBatch = os.postV3MailBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3MailBatchBatchId = os.getV3MailBatchBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3MailSend = os.postV3MailSend.handler(async ({ input }) => { throw new Error('Not implemented') })
