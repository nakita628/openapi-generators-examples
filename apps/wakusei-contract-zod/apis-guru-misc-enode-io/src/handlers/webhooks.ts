import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putWebhooksFirehose = os.putWebhooksFirehose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksFirehoseTest = os.postWebhooksFirehoseTest.handler(async ({ input }) => { throw new Error('Not implemented') })
