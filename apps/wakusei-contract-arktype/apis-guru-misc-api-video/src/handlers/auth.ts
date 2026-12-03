import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthApiKey = os.postAuthApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthRefresh = os.postAuthRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
