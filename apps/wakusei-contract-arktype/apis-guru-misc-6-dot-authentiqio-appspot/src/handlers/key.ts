import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postKey = os.postKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKey = os.deleteKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeyPK = os.getKeyPK.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKeyPK = os.postKeyPK.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKeyPK = os.putKeyPK.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKeyPK = os.deleteKeyPK.handler(async ({ input }) => { throw new Error('Not implemented') })
