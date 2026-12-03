import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVersion = os.getVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVersion = os.postVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVersionVersionId = os.getVersionVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVersionVersionId = os.putVersionVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVersionVersionId = os.deleteVersionVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
