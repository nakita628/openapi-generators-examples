import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTopics = os.getTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTopics = os.postTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTopicsId = os.getTopicsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTopicsId = os.deleteTopicsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTopicsId = os.patchTopicsId.handler(async ({ input }) => { throw new Error('Not implemented') })
