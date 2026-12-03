import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBatches = os.getBatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBatchesBatchUid = os.getBatchesBatchUid.handler(async ({ input }) => { throw new Error('Not implemented') })
