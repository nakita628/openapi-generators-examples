import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postListenPathTykBatch = os.postListenPathTykBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
