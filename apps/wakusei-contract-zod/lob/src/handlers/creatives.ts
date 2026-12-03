import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCreatives = os.postCreatives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreativesCrvId = os.getCreativesCrvId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCreativesCrvId = os.patchCreativesCrvId.handler(async ({ input }) => { throw new Error('Not implemented') })
