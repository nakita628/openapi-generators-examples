import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApikeys = os.getApikeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApikeys = os.postApikeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApikeysId = os.getApikeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApikeysId = os.putApikeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApikeysId = os.deleteApikeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
