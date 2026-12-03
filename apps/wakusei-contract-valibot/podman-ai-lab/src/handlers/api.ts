import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiVersion = os.getApiVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTags = os.getApiTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPull = os.postApiPull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiShow = os.postApiShow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiGenerate = os.postApiGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiChat = os.postApiChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPs = os.getApiPs.handler(async ({ input }) => { throw new Error('Not implemented') })
