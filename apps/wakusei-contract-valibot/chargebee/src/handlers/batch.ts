import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBatchUsageEvents = os.postBatchUsageEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
