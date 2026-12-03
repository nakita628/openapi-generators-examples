import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUntagPolicy = os.getActionUntagPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUntagPolicy = os.postActionUntagPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
