import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetadataList = os.postMetadataList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataAdd = os.postMetadataAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataUpdate = os.postMetadataUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetadataDelete = os.postMetadataDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
