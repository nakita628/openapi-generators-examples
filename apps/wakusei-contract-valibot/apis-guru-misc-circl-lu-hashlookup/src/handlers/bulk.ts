import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBulkMd5 = os.postBulkMd5.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBulkSha1 = os.postBulkSha1.handler(async ({ input }) => { throw new Error('Not implemented') })
