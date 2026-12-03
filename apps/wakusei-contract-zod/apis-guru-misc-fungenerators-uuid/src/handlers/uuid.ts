import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUuid = os.getUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUuid = os.postUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUuidVersionVersion = os.getUuidVersionVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
