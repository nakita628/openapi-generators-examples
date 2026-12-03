import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post = os.post.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppId = os.getAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAppId = os.putAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppId = os.deleteAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
