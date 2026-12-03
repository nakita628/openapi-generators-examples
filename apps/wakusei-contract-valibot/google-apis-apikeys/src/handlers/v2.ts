import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2KeysLookupKey = os.getV2KeysLookupKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameKeyString = os.getV2NameKeyString.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameUndelete = os.postV2NameUndelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentKeys = os.getV2ParentKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentKeys = os.postV2ParentKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
