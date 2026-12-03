import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVersions = os.getVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVersions = os.postVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVersions = os.deleteVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchVersions = os.patchVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVersionsId = os.getVersionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVersionsId = os.deleteVersionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchVersionsId = os.patchVersionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVersionsIdSave = os.postVersionsIdSave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVersionsIdCompare = os.getVersionsIdCompare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVersionsIdPromote = os.postVersionsIdPromote.handler(async ({ input }) => { throw new Error('Not implemented') })
