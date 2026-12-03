import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetafields = os.getMetafields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetafields = os.postMetafields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetafieldsId = os.getMetafieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMetafieldsId = os.putMetafieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMetafieldsId = os.deleteMetafieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMetafieldsId = os.patchMetafieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
