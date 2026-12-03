import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBulk = os.postBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBulk = os.putBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBulkStream = os.postBulkStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBulkStream = os.putBulkStream.handler(async ({ input }) => { throw new Error('Not implemented') })
