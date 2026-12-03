import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post = os.post.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUuid = os.getUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUuid = os.putUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUuidDtmf = os.putUuidDtmf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUuidStream = os.putUuidStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUuidStream = os.deleteUuidStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUuidTalk = os.putUuidTalk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUuidTalk = os.deleteUuidTalk.handler(async ({ input }) => { throw new Error('Not implemented') })
