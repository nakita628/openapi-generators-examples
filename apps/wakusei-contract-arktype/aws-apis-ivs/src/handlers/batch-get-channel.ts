import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBatchGetChannel = os.postBatchGetChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
