import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCacheClear = os.postCacheClear.handler(async ({ input }) => { throw new Error('Not implemented') })
