import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPublicKeys = os.getPublicKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPublicKeys = os.postPublicKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPublicKeysId = os.getPublicKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePublicKeysId = os.deletePublicKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPublicKeysId = os.patchPublicKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
