import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApikeys = os.getApikeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApikeys = os.postApikeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApikeysApiKey = os.getApikeysApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApikeysApiKey = os.deleteApikeysApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApikeysApiKey = os.patchApikeysApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
