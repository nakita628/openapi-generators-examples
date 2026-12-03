import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiKey = os.getApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiKey = os.deleteApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiKey = os.patchApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
